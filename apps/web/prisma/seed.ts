import { hashPassword } from "@/lib/auth/password";
import { prisma } from "@/lib/db";

function requiredEnvironment(name: string) {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`A variável ${name} é obrigatória para executar o seed.`);
  }

  return value;
}

async function main() {
  const name = requiredEnvironment("ADMIN_NAME");
  const email = requiredEnvironment("ADMIN_EMAIL").toLowerCase();
  const password = requiredEnvironment("ADMIN_PASSWORD");

  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD deve possuir pelo menos 8 caracteres.");
  }

  const passwordHash = await hashPassword(password);

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      name,
      email,
      passwordHash,
      isActive: true,
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
