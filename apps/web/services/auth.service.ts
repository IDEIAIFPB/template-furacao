import { prisma } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/auth/password";

export class InvalidCredentialsError extends Error {
  constructor() {
    super("Credenciais inválidas");
    this.name = "InvalidCredentialsError";
  }
}

export async function authenticateUser(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedEmail || !password) {
    throw new InvalidCredentialsError();
  }

  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  });

  if (!user || !user.isActive) {
    throw new InvalidCredentialsError();
  }

  const passwordMatches = await verifyPassword(password, user.passwordHash);

  if (!passwordMatches) {
    throw new InvalidCredentialsError();
  }

  return user;
}

export class PasswordChangeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PasswordChangeError";
  }
}

export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string,
  confirmation: string
) {
  if (!currentPassword || !newPassword || !confirmation) {
    throw new PasswordChangeError("Preencha todos os campos de senha.");
  }
  if (newPassword !== confirmation) {
    throw new PasswordChangeError("A confirmação não corresponde à nova senha.");
  }
  if (newPassword.length < 8) {
    throw new PasswordChangeError("A nova senha deve possuir pelo menos 8 caracteres.");
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || !user.isActive) {
    throw new PasswordChangeError("Não foi possível alterar a senha.");
  }

  if (!(await verifyPassword(currentPassword, user.passwordHash))) {
    throw new PasswordChangeError("A senha atual está incorreta.");
  }

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash: await hashPassword(newPassword) },
  });
}
