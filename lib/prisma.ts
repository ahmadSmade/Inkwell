import { PrismaClient } from '@prisma/client';
// DESIGN PATTERN: Singleton. Next.js dev hot-reload re-evaluates modules, which would
// open a new DB connection pool each time. Caching one instance on globalThis prevents that.
const g = globalThis as unknown as { prisma?: PrismaClient };
export const prisma = g.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== 'production') g.prisma = prisma;
