import { postsReducer, Post } from '@/context/PostsContext';
import { authReducer } from '@/context/AuthContext';
const p = (id: string, title = 't') => ({ id, title } as Post);
test('posts reducer add / update / remove', () => {
  let s = postsReducer({ posts: [], loaded: false }, { type: 'SET', posts: [p('1')] });
  s = postsReducer(s, { type: 'ADD', post: p('2') }); expect(s.posts.map((x) => x.id)).toEqual(['2', '1']);
  s = postsReducer(s, { type: 'UPDATE', post: p('1', 'new') }); expect(s.posts[1].title).toBe('new');
  s = postsReducer(s, { type: 'REMOVE', id: '2' }); expect(s.posts).toHaveLength(1);
});
test('auth reducer sets user and stops loading', () => {
  expect(authReducer({ user: null, loading: true }, { type: 'SET_USER', user: { id: '1', name: 'A', email: 'a@a.io' } })).toEqual({ user: { id: '1', name: 'A', email: 'a@a.io' }, loading: false });
});
