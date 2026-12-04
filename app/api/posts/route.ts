import { NextResponse } from 'next/server';
import { makePostService } from '@/lib/postService';
import { prismaPostRepo } from '@/lib/prismaPostRepo';
import { postSchema } from '@/lib/validation';
import { handle } from '@/lib/errors';
import { userIdFromRequest } from '@/lib/auth';
export const dynamic = 'force-dynamic';
const svc = makePostService(prismaPostRepo);
export const GET = handle(async (req) => {
  const q = new URL(req.url).searchParams;
  return NextResponse.json(
    await svc.list(Number(q.get('page')) || 1, Number(q.get('limit')) || 20),
  );
});
export const POST = handle(async (req) => {
  const uid = userIdFromRequest(req);
  const post = await svc.create(uid, postSchema.parse(await req.json()));
  return NextResponse.json({ post }, { status: 201 });
});
