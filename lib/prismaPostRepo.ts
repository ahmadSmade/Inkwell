import { prisma } from './prisma';
import { PostRepo } from './postService';
const include = { author: { select: { id: true, name: true } } };
export const prismaPostRepo: PostRepo = {
   findAll: ({ skip, take }) =>
    prisma.post.findMany({ orderBy: { createdAt: 'desc' }, skip, take, include }),
  count: () => prisma.post.count(),
  findById: (id) => prisma.post.findUnique({ where: { id }, include }),
  create: (data) => prisma.post.create({ data, include }),
  update: (id, data) => prisma.post.update({ where: { id }, data, include }),
  delete: (id) => prisma.post.delete({ where: { id } }),
};
