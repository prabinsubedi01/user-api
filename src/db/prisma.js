import { PrismaClient } from '@prisma/client';

/** One PrismaClient per process (connection pooling is inside the engine). */
export function createPrisma() {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });
}