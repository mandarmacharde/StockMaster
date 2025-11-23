import { PrismaClient } from "@prisma/client";

let prisma;

if (!global.__prisma) {
  prisma = new PrismaClient();
  global.__prisma = prisma;
} else {
  prisma = global.__prisma;
}

export default prisma;
