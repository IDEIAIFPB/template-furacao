import { randomBytes } from "node:crypto";
import { MaterialCategory, Prisma, UnitOfMeasure } from "@prisma/client";
import { prisma } from "@/lib/db";
import {
  getBalanceForMaterial,
  hasMovementsForMaterial,
  listMovements,
} from "@/services/movements.service";

export const MATERIAL_CATEGORIES = [
  "PERISHABLE",
  "IT_COMPONENT",
  "COMMON_USE",
  "CLEANING",
  "TOOL",
] as const;

export const UNITS_OF_MEASURE = [
  "UNIT",
  "BOX",
  "PACKAGE",
  "REAM",
  "METER",
  "LITER",
] as const;

export type MaterialInput = {
  name: string;
  description?: string | null;
  category: string;
  unit: string;
  storageLocation: string;
  notes?: string | null;
  minimumStock?: number | null;
  manufactureDate?: string | null;
  expirationDate?: string | null;
};

export type MaterialListQuery = {
  page?: number;
  search?: string;
  category?: string;
  expiration?: "expired" | "not-expired";
  sort?: "name" | "balance";
  direction?: "asc" | "desc";
};

export class MaterialNotFoundError extends Error {}
export class DuplicateMaterialNameError extends Error {}
export class InvalidMaterialError extends Error {}
export class MaterialHasMovementsError extends Error {}
export class MaterialUnitLockedError extends Error {}

export function materialInputFromUnknown(payload: unknown): MaterialInput {
  if (!payload || typeof payload !== "object") {
    throw new InvalidMaterialError("Dados do material inválidos.");
  }

  const value = payload as Record<string, unknown>;
  if (
    typeof value.name !== "string" ||
    typeof value.category !== "string" ||
    typeof value.unit !== "string" ||
    typeof value.storageLocation !== "string"
  ) {
    throw new InvalidMaterialError("Preencha os campos obrigatórios do material.");
  }

  if (
    value.minimumStock !== undefined &&
    value.minimumStock !== null &&
    typeof value.minimumStock !== "number"
  ) {
    throw new InvalidMaterialError("O estoque mínimo deve ser um número inteiro.");
  }

  return {
    name: value.name,
    description: typeof value.description === "string" ? value.description : null,
    category: value.category,
    unit: value.unit,
    storageLocation: value.storageLocation,
    notes: typeof value.notes === "string" ? value.notes : null,
    minimumStock: value.minimumStock as number | null | undefined,
    manufactureDate:
      typeof value.manufactureDate === "string" ? value.manufactureDate : null,
    expirationDate:
      typeof value.expirationDate === "string" ? value.expirationDate : null,
  };
}

function normalizeName(name: string) {
  return name.trim().toLocaleLowerCase("pt-BR");
}

function dateOnly(value: string | null | undefined, field: string) {
  if (!value) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new InvalidMaterialError(`${field} deve ser uma data válida.`);
  }

  const result = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(result.getTime())) {
    throw new InvalidMaterialError(`${field} deve ser uma data válida.`);
  }

  return result;
}

function validateInput(input: MaterialInput) {
  const name = input.name?.trim();
  const storageLocation = input.storageLocation?.trim();
  const category = input.category as MaterialCategory;
  const unit = input.unit as UnitOfMeasure;

  if (!name || !storageLocation) {
    throw new InvalidMaterialError("Nome e local de guarda são obrigatórios.");
  }

  if (!MATERIAL_CATEGORIES.includes(category)) {
    throw new InvalidMaterialError("Categoria inválida.");
  }

  if (!UNITS_OF_MEASURE.includes(unit)) {
    throw new InvalidMaterialError("Unidade de medida inválida.");
  }

  if (
    input.minimumStock !== undefined &&
    input.minimumStock !== null &&
    (!Number.isInteger(input.minimumStock) || input.minimumStock < 0)
  ) {
    throw new InvalidMaterialError(
      "O estoque mínimo deve ser um inteiro não negativo."
    );
  }

  const manufactureDate = dateOnly(input.manufactureDate, "Data de fabricação");
  const expirationDate = dateOnly(input.expirationDate, "Data de validade");

  if (category === "PERISHABLE" && (!manufactureDate || !expirationDate)) {
    throw new InvalidMaterialError(
      "Materiais perecíveis exigem data de fabricação e data de validade."
    );
  }

  if (
    manufactureDate &&
    expirationDate &&
    manufactureDate > expirationDate
  ) {
    throw new InvalidMaterialError(
      "A data de fabricação não pode ser posterior à data de validade."
    );
  }

  return {
    name,
    normalizedName: normalizeName(name),
    description: input.description?.trim() || null,
    category,
    unit,
    storageLocation,
    notes: input.notes?.trim() || null,
    minimumStock: input.minimumStock ?? null,
    manufactureDate,
    expirationDate,
  };
}

function todayInUtcMinus3() {
  const localDate = new Date(Date.now() - 3 * 60 * 60 * 1000);
  return new Date(
    Date.UTC(
      localDate.getUTCFullYear(),
      localDate.getUTCMonth(),
      localDate.getUTCDate()
    )
  );
}

function generateCode() {
  return `MAT-${randomBytes(4).toString("hex").toUpperCase()}`;
}

async function presentMaterial(material: Prisma.MaterialGetPayload<object>) {
  const { normalizedName: _, ...publicMaterial } = material;
  const today = todayInUtcMinus3();
  const [balance, hasMovements] = await Promise.all([
    getBalanceForMaterial(material.id),
    hasMovementsForMaterial(material.id),
  ]);
  const isExpired =
    material.category === "PERISHABLE" &&
    material.expirationDate !== null &&
    material.expirationDate < today;

  return {
    ...publicMaterial,
    balance,
    hasMovements,
    isExpired,
  };
}

function buildWhere(query: MaterialListQuery): Prisma.MaterialWhereInput {
  const where: Prisma.MaterialWhereInput = {};
  const search = query.search?.trim();

  if (search) {
    where.name = { contains: search, mode: "insensitive" };
  }

  if (query.category && MATERIAL_CATEGORIES.includes(query.category as never)) {
    where.category = query.category as MaterialCategory;
  }

  if (query.expiration && query.category === "PERISHABLE") {
    where.category = MaterialCategory.PERISHABLE;
    where.expirationDate =
      query.expiration === "expired"
        ? { lt: todayInUtcMinus3() }
        : { gte: todayInUtcMinus3() };
  }

  return where;
}

export async function listMaterials(query: MaterialListQuery = {}) {
  const page = Math.max(1, query.page ?? 1);
  const pageSize = 10;
  const where = buildWhere(query);
  const direction = query.direction ?? "asc";
  const total = await prisma.material.count({ where });
  let materials;

  if (query.sort === "balance") {
    const allMaterials = await prisma.material.findMany({ where });
    const presented = await Promise.all(allMaterials.map(presentMaterial));
    presented.sort((left, right) => {
      const balanceDifference = left.balance - right.balance;
      if (balanceDifference !== 0) {
        return direction === "desc" ? -balanceDifference : balanceDifference;
      }
      return left.name.localeCompare(right.name, "pt-BR");
    });
    return {
      items: presented.slice((page - 1) * pageSize, page * pageSize),
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  materials = await prisma.material.findMany({
    where,
    orderBy: [{ name: direction }],
    skip: (page - 1) * pageSize,
    take: pageSize,
  });

  return {
    items: await Promise.all(materials.map(presentMaterial)),
    page,
    pageSize,
    total,
    totalPages: Math.ceil(total / pageSize),
  };
}

export async function getMaterial(id: string) {
  const material = await prisma.material.findUnique({ where: { id } });
  if (!material) throw new MaterialNotFoundError("Material não encontrado.");
  const movementSummary = await listMovements(id);

  return {
    ...(await presentMaterial(material)),
    movements: movementSummary.items,
  };
}

export async function createMaterial(input: MaterialInput) {
  const data = validateInput(input);

  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return presentMaterial(
        await prisma.material.create({ data: { ...data, code: generateCode() } })
      );
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
          const target = Array.isArray(error.meta?.target)
            ? error.meta.target.join(",")
            : String(error.meta?.target ?? "");
          if (target.includes("normalized_name")) {
            throw new DuplicateMaterialNameError("Nome de material já utilizado.");
          }
          continue;
        }
      }
      throw error;
    }
  }

  throw new Error("Não foi possível gerar um código único para o material.");
}

export async function updateMaterial(id: string, input: MaterialInput) {
  const current = await prisma.material.findUnique({ where: { id } });
  if (!current) throw new MaterialNotFoundError("Material não encontrado.");

  const data = validateInput(input);
  const hasMovements = await hasMovementsForMaterial(id);
  if (current.unit !== data.unit && hasMovements) {
    throw new MaterialUnitLockedError(
      "A unidade de medida não pode ser alterada após uma movimentação."
    );
  }
  try {
    return presentMaterial(await prisma.material.update({ where: { id }, data }));
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new DuplicateMaterialNameError("Nome de material já utilizado.");
    }
    throw error;
  }
}

export async function deleteMaterial(id: string) {
  const material = await prisma.material.findUnique({ where: { id } });
  if (!material) throw new MaterialNotFoundError("Material não encontrado.");
  if (await hasMovementsForMaterial(id)) {
    throw new MaterialHasMovementsError(
      "Materiais com movimentações não podem ser excluídos."
    );
  }

  await prisma.material.delete({ where: { id } });
}
