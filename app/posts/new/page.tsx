'use client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import PostForm from '@/components/PostForm';
import { useAuth } from '@/context/AuthContext';
import { usePosts } from '@/context/PostsContext';
export default function NewPost() {
  const { user, loading } = useAuth(); const { createPost } = usePosts(); const router = useRouter();
  if (loading) return <p>Loading…</p>;
  if (!user) return <p>Please <Link href="/login">log in</Link> to write a post.</p>;
  return (<><h1>New post</h1><PostForm label="Publish post" onSubmit={async (v) => { const p = await createPost(v); router.push(`/posts/${p.id}`); }} /></>);
}
