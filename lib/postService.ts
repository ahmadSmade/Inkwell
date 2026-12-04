import { HttpError } from './errors';

export interface PostInput {
  title: string;
  content: string;
  category: string;
}
export interface Post extends PostInput {
  id: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
  author: { id: string; name: string };
}
export interface PostRepo {
  findAll(opts: { skip: number; take: number }): Promise<Post[]>;
  count(): Promise<number>;
  findById(id: string): Promise<Post | null>;
  create(data: PostInput & { authorId: string }): Promise<Post>;
  update(id: string, data: PostInput): Promise<Post>;
  delete(id: string): Promise<unknown>;
}

// Business rules (ownership) live here, isolated from HTTP and from Prisma.
export const makePostService = (repo: PostRepo) => {
  async function get(id: string): Promise<Post> {
    const post = await repo.findById(id);
    if (!post) throw new HttpError(404, 'Post not found');
    return post;
  }

  return {
    get,
    async list(page = 1, limit = 20) {
      const take = Math.min(Math.max(limit, 1), 50);
      const current = Math.max(page, 1);
      const [posts, total] = await Promise.all([
        repo.findAll({ skip: (current - 1) * take, take }),
        repo.count(),
      ]);
      return { posts, total, page: current, limit: take };
    },
    create: (authorId: string, data: PostInput) => repo.create({ ...data, authorId }),
    async update(userId: string, id: string, data: PostInput) {
      const post = await get(id);
      if (post.authorId !== userId) throw new HttpError(403, 'You can only edit your own posts');
      return repo.update(id, data);
    },
    async remove(userId: string, id: string) {
      const post = await get(id);
      if (post.authorId !== userId) throw new HttpError(403, 'You can only delete your own posts');
      await repo.delete(id);
    },
  };
};