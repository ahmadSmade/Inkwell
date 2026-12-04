import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { loginSchema } from '@/lib/validation';
import { handle, HttpError } from '@/lib/errors';
import { signToken, cookieHeader } from '@/lib/auth';
export const POST = handle(async (req) => {
  const { email, password } = loginSchema.parse(await req.json());
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw new HttpError(401, 'Incorrect email or password');
  const res = NextResponse.json({ user: { id: user.id, name: user.name, email } });
  res.headers.set('Set-Cookie', cookieHeader(signToken(user.id)));
  return res;
});
