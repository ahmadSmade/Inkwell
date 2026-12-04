"use client";
import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  ReactNode,
} from "react";
import { api } from "@/lib/api";
export type Post = {
  id: string;
  title: string;
  content: string;
  category: string;
  authorId: string;
  author: { id: string; name: string };
  createdAt: string;
};
type State = { posts: Post[]; loaded: boolean };
type Action =
  | { type: "SET"; posts: Post[] }
  | { type: "ADD"; post: Post }
  | { type: "UPDATE"; post: Post }
  | { type: "REMOVE"; id: string };
export function postsReducer(s: State, a: Action): State {
  switch (a.type) {
    case "SET":
      return { posts: a.posts, loaded: true };
    case "ADD":
      return { ...s, posts: [a.post, ...s.posts] };
    case "UPDATE":
      return {
        ...s,
        posts: s.posts.map((p) => (p.id === a.post.id ? a.post : p)),
      };
    case "REMOVE":
      return { ...s, posts: s.posts.filter((p) => p.id !== a.id) };
    default:
      return s;
  }
}
type PostsValue = State & {
  fetchPosts(): Promise<void>;
  createPost(b: object): Promise<Post>;
  updatePost(id: string, b: object): Promise<Post>;
  deletePost(id: string): Promise<void>;
};
const Ctx = createContext<PostsValue | null>(null);
export function PostsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(postsReducer, {
    posts: [],
    loaded: false,
  });
  const fetchPosts = useCallback(
    async () =>
      dispatch({ type: "SET", posts: (await api("/api/posts")).posts }),
    [],
  );
  const createPost = useCallback(async (b: object) => {
    const { post } = await api("/api/posts", {
      method: "POST",
      body: JSON.stringify(b),
    });
    dispatch({ type: "ADD", post });
    return post as Post;
  }, []);
  const updatePost = useCallback(async (id: string, b: object) => {
    const { post } = await api(`/api/posts/${id}`, {
      method: "PUT",
      body: JSON.stringify(b),
    });
    dispatch({ type: "UPDATE", post });
    return post as Post;
  }, []);
  const deletePost = useCallback(async (id: string) => {
    await api(`/api/posts/${id}`, { method: "DELETE" });
    dispatch({ type: "REMOVE", id });
  }, []);
  return (
    <Ctx.Provider
      value={{ ...state, fetchPosts, createPost, updatePost, deletePost }}
    >
      {children}
    </Ctx.Provider>
  );
}
export function usePosts() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('usePosts must be used inside PostsProvider');
  return ctx;
}