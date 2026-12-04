'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import PostForm from '@/components/PostForm';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { usePosts, Post } from '@/context/PostsContext';
export default function EditPost({ params }: { params: { id: string } }) {
  const { user, loading } = useAuth(); const { updatePost } = usePosts(); const router = useRouter();
  const [post, setPost] = useState<Post | null>(null); const [err, setErr] = useState('');
  useEffect(() => { api(`/api/posts/${params.id}`).then((d) => setPost(d.post)).catch((e) => setErr(e.message)); }, [params.id]);
  if (err) return <p role="alert" className="error">{err}</p>;
  if (loading || !post) return <p>Loading…</p>;
  if (user?.id !== post.authorId) return <p>You can only edit your own posts. <Link href="/">Back to all posts</Link></p>;
  return (<><h1>Edit post</h1><PostForm initial={post} label="Save changes" onSubmit={async (v) => { await updatePost(post.id, v); router.push(`/posts/${post.id}`); }} /></>);
}
