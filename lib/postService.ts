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
  findAll(): Promise<Post[]>;
  findById(id: string): Promise<Post | null>;
  create(data: PostInput & { authorId: string }): Promise<Post>;
  update(id: string, data: PostInput): Promise<Post>;
  delete(id: string): Promise<unknown>;
}

// Business rules (ownership) live here, isolated from HTTP and from Prisma.
export const makePostService = (repo: PostRepo) => ({
  list: () => repo.findAll(),
  async get(id: string) {
    const post = await repo.findById(id);
    if (!post) throw new HttpError(404, 'Post not found');
    return post;
  },
  create: (authorId: string, data: PostInput) => repo.create({ ...data, authorId }),
  async update(userId: string, id: string, data: PostInput) {
    const post = await this.get(id);
    if (post.authorId !== userId) throw new HttpError(403, 'You can only edit your own posts');
    return repo.update(id, data);
  },
  async remove(userId: string, id: string) {
    const post = await this.get(id);
    if (post.authorId !== userId) throw new HttpError(403, 'You can only delete your own posts');
    await repo.delete(id);
  },
});