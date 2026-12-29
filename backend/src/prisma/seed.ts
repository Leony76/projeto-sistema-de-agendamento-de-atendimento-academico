
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcrypt";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const password = await bcrypt.hash("12345678", 10);

  await prisma.user.upsert({
    where: {
      email: "manager@gmail.com",
    },
    update: {},
    create: {
      name: "Gestor",
      email: "manager@gmail.com",
      password,
      role: "MANAGER",
      hasTemporaryPassword: false,
    },
  });

  console.log("Gestor criado ou já existente!");
}

main().catch((error) => {
  console.error("Erro ao executar seed:", error);
  process.exitCode = 1;
}).finally(async () => {
  await prisma.$disconnect();
});
