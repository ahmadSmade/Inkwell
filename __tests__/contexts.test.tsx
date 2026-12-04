import { renderHook, act, waitFor } from '@testing-library/react';
import { PostsProvider, usePosts } from '@/context/PostsContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';

const ok = (body: unknown, status = 200) =>
  Promise.resolve({ ok: true, status, json: () => Promise.resolve(body) });

beforeEach(() => {
  global.fetch = jest.fn();
});

test('posts provider keeps state in sync with the API', async () => {
  const { result } = renderHook(() => usePosts(), { wrapper: PostsProvider });

  (fetch as jest.Mock).mockReturnValueOnce(ok({ posts: [{ id: '1', title: 'a' }] }));
  await act(() => result.current.fetchPosts());
  expect(result.current.posts).toHaveLength(1);

  (fetch as jest.Mock).mockReturnValueOnce(ok({ post: { id: '2', title: 'b' } }, 201));
  await act(() => result.current.createPost({ title: 'b' }));
  expect(result.current.posts[0].id).toBe('2');

  (fetch as jest.Mock).mockReturnValueOnce(ok({ post: { id: '2', title: 'new' } }));
  await act(() => result.current.updatePost('2', { title: 'new' }));
  expect(result.current.posts[0].title).toBe('new');

  (fetch as jest.Mock).mockReturnValueOnce(ok({}, 204));
  await act(() => result.current.deletePost('2'));
  expect(result.current.posts).toHaveLength(1);
});

test('auth provider loads the session, logs in and logs out', async () => {
  (fetch as jest.Mock).mockRejectedValueOnce(new Error('no session'));
  const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.user).toBeNull();

  (fetch as jest.Mock).mockReturnValueOnce(
    ok({ user: { id: '1', name: 'Ana', email: 'ana@x.io' } }),
  );
  await act(() => result.current.login({ email: 'ana@x.io', password: 'secret123' }));
  expect(result.current.user?.name).toBe('Ana');

  (fetch as jest.Mock).mockReturnValueOnce(ok({ ok: true }));
  await act(() => result.current.logout());
  expect(result.current.user).toBeNull();
});