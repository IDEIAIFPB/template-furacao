import { Prisma } from "@prisma/client";
import { hashPassword } from "@/lib/auth/password";
import { prisma } from "@/lib/db";

export type UserInput = {
  name: string;
  email: string;
  password: string;
};

export class InvalidUserError extends Error {}
export class DuplicateUserEmailError extends Error {}
export class UserNotFoundError extends Error {}

export function userInputFromUnknown(payload: unknown): UserInput {
  if (!payload || typeof payload !== "object") {
    throw new InvalidUserError("Dados do usuário inválidos.");
  }

  const value = payload as Record<string, unknown>;
  if (
    typeof value.name !== "string" ||
    typeof value.email !== "string" ||
    typeof value.password !== "string"
  ) {
    throw new InvalidUserError("Preencha nome, e-mail e senha.");
  }

  return { name: value.name, email: value.email, password: value.password };
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function validateInput(input: UserInput) {
  const name = input.name.trim();
  const email = normalizeEmail(input.email);

  if (!name || !email || !input.password) {
    throw new InvalidUserError("Nome, e-mail e senha são obrigatórios.");
  }
  if (!email.includes("@")) {
    throw new InvalidUserError("Informe um e-mail válido.");
  }
  if (input.password.length < 8) {
    throw new InvalidUserError("A senha deve possuir pelo menos 8 caracteres.");
  }

  return { name, email, password: input.password };
}

function publicUser(user: Prisma.UserGetPayload<object>) {
  const { passwordHash: _, ...safeUser } = user;
  return safeUser;
}

export async function listUsers() {
  const users = await prisma.user.findMany({ orderBy: [{ name: "asc" }] });
  return users.map(publicUser);
}

export async function createUser(input: UserInput) {
  const data = validateInput(input);
  try {
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        passwordHash: await hashPassword(data.password),
        isActive: true,
      },
    });
    return publicUser(user);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new DuplicateUserEmailError("E-mail já utilizado.");
    }
    throw error;
  }
}

export async function updateUserStatus(id: string, isActive: boolean) {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw new UserNotFoundError("Usuário não encontrado.");

  return prisma.$transaction(async (tx) => {
    const updatedUser = await tx.user.update({
      where: { id },
      data: { isActive },
    });

    if (!isActive) {
      await tx.session.deleteMany({ where: { userId: id } });
    }

    return publicUser(updatedUser);
  });
}
