// UITLEG:
// Prisma database connectie.
//
// GEBRUIK:
// import { db } from '@/lib/db'
// await db.animal.findMany()

import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

export const db =
  globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
