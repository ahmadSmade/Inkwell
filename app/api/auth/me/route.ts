import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { handle, HttpError } from '@/lib/errors';
import { userIdFromRequest } from '@/lib/auth';
export const dynamic = 'force-dynamic';
export const GET = handle(async (req) => {
  const user = await prisma.user.findUnique({ where: { id: userIdFromRequest(req) }, select: { id: true, name: true, email: true } });
  if (!user) throw new HttpError(401, 'Account no longer exists');
  return NextResponse.json({ user });
});
