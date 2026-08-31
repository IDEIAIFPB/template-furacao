import { MovementReason, MovementType, Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

export const ENTRY_REASONS = ["PURCHASE", "DONATION", "RETURN"] as const;
export const EXIT_REASONS = [
  "REQUEST",
  "INTERNAL_CONSUMPTION",
  "DISPOSAL",
  "LOSS",
] as const;

export type MovementInput = {
  type: string;
  reason: string;
  quantity: number;
  withdrawnBy?: string | null;
};

export class MovementValidationError extends Error {}
export class InsufficientStockError extends Error {}
export class MovementNotFoundError extends Error {}
export class InvalidReversalError extends Error {}
export class MovementAlreadyReversedError extends Error {}

export function movementInputFromUnknown(payload: unknown): MovementInput {
  if (!payload || typeof payload !== "object") {
    throw new MovementValidationError("Dados da movimentação inválidos.");
  }

  const value = payload as Record<string, unknown>;
  if (
    typeof value.type !== "string" ||
    typeof value.reason !== "string" ||
    typeof value.quantity !== "number"
  ) {
    throw new MovementValidationError("Preencha os dados da movimentação.");
  }

  return {
    type: value.type,
    reason: value.reason,
    quantity: value.quantity,
    withdrawnBy: typeof value.withdrawnBy === "string" ? value.withdrawnBy : null,
  };
}

export function reversalInputFromUnknown(payload: unknown) {
  if (!payload || typeof payload !== "object") {
    throw new MovementValidationError("Dados do estorno inválidos.");
  }

  const value = payload as Record<string, unknown>;
  if (typeof value.justification !== "string" || !value.justification.trim()) {
    throw new MovementValidationError("A justificativa do estorno é obrigatória.");
  }

  return { justification: value.justification.trim() };
}

function validateInput(input: MovementInput) {
  if (input.type !== "ENTRY" && input.type !== "EXIT") {
    throw new MovementValidationError("Tipo de movimentação inválido.");
  }
  if (!Number.isInteger(input.quantity) || input.quantity <= 0) {
    throw new MovementValidationError("A quantidade deve ser um inteiro maior que zero.");
  }

  const validReasons = input.type === "ENTRY" ? ENTRY_REASONS : EXIT_REASONS;
  if (!validReasons.includes(input.reason as never)) {
    throw new MovementValidationError("Motivo incompatível com o tipo de movimentação.");
  }

  const withdrawnBy = input.withdrawnBy?.trim() || null;
  if (input.type === "EXIT" && !withdrawnBy) {
    throw new MovementValidationError("Informe quem retirou o material.");
  }

  return {
    type: input.type as MovementType,
    reason: input.reason as MovementReason,
    quantity: input.quantity,
    withdrawnBy: input.type === "EXIT" ? withdrawnBy : null,
  };
}

function calculateBalance(
  groups: Array<{ type: MovementType; _sum: { quantity: number | null } }>
) {
  return groups.reduce(
    (balance, group) =>
      balance + (group.type === "ENTRY" ? 1 : -1) * (group._sum.quantity ?? 0),
    0
  );
}

async function balanceInTransaction(
  client: Prisma.TransactionClient | typeof prisma,
  materialId: string
) {
  const groups = await client.movement.groupBy({
    by: ["type"],
    where: { materialId },
    _sum: { quantity: true },
  });
  return calculateBalance(groups);
}

async function lockMaterial(client: Prisma.TransactionClient, materialId: string) {
  const rows = await client.$queryRaw<Array<{ id: string }>>`
    SELECT id FROM materials WHERE id = ${materialId} FOR UPDATE
  `;
  if (!rows[0]) throw new MovementNotFoundError("Material não encontrado.");
}

export async function getBalanceForMaterial(materialId: string) {
  return balanceInTransaction(prisma, materialId);
}

export async function hasMovementsForMaterial(materialId: string) {
  const movement = await prisma.movement.findFirst({
    where: { materialId },
    select: { id: true },
  });
  return Boolean(movement);
}

function presentMovement(movement: Prisma.MovementGetPayload<{
  include: { user: { select: { id: true; name: true; email: true } } };
}>) {
  return {
    id: movement.id,
    type: movement.type,
    reason: movement.reason,
    quantity: movement.quantity,
    withdrawnBy: movement.withdrawnBy,
    occurredAt: movement.occurredAt,
    originalMovementId: movement.originalMovementId,
    reversalJustification: movement.reversalJustification,
    user: movement.user,
    isReversal: Boolean(movement.originalMovementId),
    canBeReversed: !movement.originalMovementId,
  };
}

const movementInclude = {
  user: { select: { id: true, name: true, email: true } },
} as const;

export async function listMovements(materialId: string) {
  const material = await prisma.material.findUnique({
    where: { id: materialId },
    select: { id: true, name: true, unit: true },
  });
  if (!material) throw new MovementNotFoundError("Material não encontrado.");

  const [movements, balance] = await Promise.all([
    prisma.movement.findMany({
      where: { materialId },
      include: movementInclude,
      orderBy: { occurredAt: "desc" },
    }),
    getBalanceForMaterial(materialId),
  ]);

  const originalIds = movements
    .filter((movement) => !movement.originalMovementId)
    .map((movement) => movement.id);
  const reversals = await prisma.movement.findMany({
    where: { originalMovementId: { in: originalIds } },
    select: { originalMovementId: true },
  });
  const reversedIds = new Set(
    reversals.map((movement) => movement.originalMovementId)
  );

  return {
    material,
    balance,
    items: movements.map((movement) => ({
      ...presentMovement(movement),
      canBeReversed:
        !movement.originalMovementId && !reversedIds.has(movement.id),
    })),
  };
}

export async function createMovement(
  materialId: string,
  userId: string,
  input: MovementInput
) {
  const data = validateInput(input);

  return prisma.$transaction(async (tx) => {
    await lockMaterial(tx, materialId);
    const balance = await balanceInTransaction(tx, materialId);
    if (data.type === "EXIT" && data.quantity > balance) {
      throw new InsufficientStockError(
        `Saldo insuficiente. Disponível: ${balance}.`
      );
    }

    return tx.movement.create({
      data: { ...data, materialId, userId },
      include: movementInclude,
    });
  });
}

export async function reverseMovement(
  movementId: string,
  userId: string,
  justification: string
) {
  const cleanJustification = justification.trim();
  if (!cleanJustification) {
    throw new MovementValidationError("A justificativa do estorno é obrigatória.");
  }

  return prisma.$transaction(async (tx) => {
    const original = await tx.movement.findUnique({
      where: { id: movementId },
    });
    if (!original) throw new MovementNotFoundError("Movimentação não encontrada.");
    if (original.originalMovementId) {
      throw new InvalidReversalError(
        "Somente movimentações originais podem ser estornadas."
      );
    }

    await lockMaterial(tx, original.materialId);
    const existingReversal = await tx.movement.findFirst({
      where: { originalMovementId: original.id },
      select: { id: true },
    });
    if (existingReversal) {
      throw new MovementAlreadyReversedError("A movimentação já foi estornada.");
    }

    const balance = await balanceInTransaction(tx, original.materialId);
    const inverseType = original.type === "ENTRY" ? "EXIT" : "ENTRY";
    if (inverseType === "EXIT" && original.quantity > balance) {
      throw new InsufficientStockError(
        `Saldo insuficiente para estornar. Disponível: ${balance}.`
      );
    }

    const user = inverseType === "EXIT"
      ? await tx.user.findUnique({ where: { id: userId }, select: { name: true } })
      : null;

    return tx.movement.create({
      data: {
        materialId: original.materialId,
        userId,
        type: inverseType,
        reason: original.reason,
        quantity: original.quantity,
        withdrawnBy: inverseType === "EXIT" ? user?.name ?? "Estorno" : null,
        originalMovementId: original.id,
        reversalJustification: cleanJustification,
      },
      include: movementInclude,
    });
  });
}
