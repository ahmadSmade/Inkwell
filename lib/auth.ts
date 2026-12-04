import jwt from 'jsonwebtoken';
import { HttpError } from './errors';
const secret = () => { const s = process.env.JWT_SECRET; if (!s) throw new Error('JWT_SECRET is not set'); return s; };
export const COOKIE = 'inkwell_token';
export const signToken = (userId: string) => jwt.sign({ sub: userId }, secret(), { expiresIn: '7d' });
export function userIdFromRequest(req: Request): string {
  const raw = req.headers.get('cookie')?.split('; ').find((c) => c.startsWith(COOKIE + '='))?.slice(COOKIE.length + 1);
  if (!raw) throw new HttpError(401, 'Not authenticated');
  try { return (jwt.verify(raw, secret()) as { sub: string }).sub; }
  catch { throw new HttpError(401, 'Invalid or expired session'); }
}
export const cookieHeader = (token: string, maxAge = 604800) =>
  `${COOKIE}=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${maxAge}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`;
