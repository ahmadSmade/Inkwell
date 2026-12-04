/** @jest-environment node */
import { makePostService, PostRepo } from "@/lib/postService";
const post = { id: "p1", authorId: "u1" };
const repo = (): jest.Mocked<PostRepo> => ({
  findAll: jest.fn().mockResolvedValue([]),
  count: jest.fn().mockResolvedValue(45),
  findById: jest.fn().mockResolvedValue(post),
  create: jest.fn(),
  update: jest.fn().mockResolvedValue({}),
  delete: jest.fn(),
});
const input = { title: "Title", content: "A long enough body", category: "General" };
test("owner can update and delete", async () => {
  const r = repo();
  const s = makePostService(r);
  await s.update("u1", "p1", input);
  await s.remove("u1", "p1");
  expect(r.update).toHaveBeenCalled();
  expect(r.delete).toHaveBeenCalledWith("p1");
});
test("non-owner gets 403 and nothing is written", async () => {
  const r = repo();
  const s = makePostService(r);
  await expect(s.update("u2", "p1", input)).rejects.toMatchObject({ status: 403 });
  await expect(s.remove("u2", "p1")).rejects.toMatchObject({ status: 403 });
  expect(r.update).not.toHaveBeenCalled();
  expect(r.delete).not.toHaveBeenCalled();
});
test("missing post gives 404", async () => {
  const r = repo();
  r.findById.mockResolvedValue(null);
  await expect(makePostService(r).get("nope")).rejects.toMatchObject({
    status: 404,
  });
});
test('list clamps page size and computes the offset', async () => {
  const r = repo();
  const result = await makePostService(r).list(3, 500);
  expect(r.findAll).toHaveBeenCalledWith({ skip: 100, take: 50 });
  expect(result).toMatchObject({ total: 45, page: 3, limit: 50 });
});
