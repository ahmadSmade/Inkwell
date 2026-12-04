import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { registerSchema } from '@/lib/validation';
import { handle, HttpError } from '@/lib/errors';
import { signToken, cookieHeader } from '@/lib/auth';
export const POST = handle(async (req) => {
  const { name, email, password } = registerSchema.parse(await req.json());
  if (await prisma.user.findUnique({ where: { email } })) throw new HttpError(409, 'Email already registered');
  const user = await prisma.user.create({ data: { name, email, passwordHash: await bcrypt.hash(password, 10) } });
  const res = NextResponse.json({ user: { id: user.id, name, email } }, { status: 201 });
  res.headers.set('Set-Cookie', cookieHeader(signToken(user.id)));
  return res;
});
