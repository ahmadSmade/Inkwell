import { NextResponse } from 'next/server';
import { makePostService } from '@/lib/postService';
import { prismaPostRepo } from '@/lib/prismaPostRepo';
import { postSchema } from '@/lib/validation';
import { handle } from '@/lib/errors';
import { userIdFromRequest } from '@/lib/auth';
export const dynamic = 'force-dynamic';
const svc = makePostService(prismaPostRepo);
export const GET = handle(async (_r, { params }) => NextResponse.json({ post: await svc.get(params.id) }));
export const PUT = handle(async (req, { params }) => {
  const uid = userIdFromRequest(req);
  return NextResponse.json({ post: await svc.update(uid, params.id, postSchema.parse(await req.json())) });
});
export const DELETE = handle(async (req, { params }) => {
  await svc.remove(userIdFromRequest(req), params.id);
  return new Response(null, { status: 204 });
});
