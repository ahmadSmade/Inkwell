import { HttpError } from './errors';
export interface PostRepo {
  findAll(): Promise<any[]>;
  findById(id: string): Promise<any | null>;
  create(data: any): Promise<any>;
  update(id: string, data: any): Promise<any>;
  delete(id: string): Promise<any>;
}
// Business rules (ownership) live here, isolated from HTTP and from Prisma, so they are unit-testable.
export const makePostService = (repo: PostRepo) => ({
  list: () => repo.findAll(),
  async get(id: string) {
    const p = await repo.findById(id);
    if (!p) throw new HttpError(404, 'Post not found');
    return p;
  },
  create: (authorId: string, data: { title: string; content: string; category: string }) => repo.create({ ...data, authorId }),
  async update(userId: string, id: string, data: any) {
    const p = await this.get(id);
    if (p.authorId !== userId) throw new HttpError(403, 'You can only edit your own posts');
    return repo.update(id, data);
  },
  async remove(userId: string, id: string) {
    const p = await this.get(id);
    if (p.authorId !== userId) throw new HttpError(403, 'You can only delete your own posts');
    await repo.delete(id);
  },
});
