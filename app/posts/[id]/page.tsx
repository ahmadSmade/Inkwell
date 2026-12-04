'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { usePosts, Post } from '@/context/PostsContext';
export default function PostPage({ params }: { params: { id: string } }) {
  const [post, setPost] = useState<Post | null>(null); const [err, setErr] = useState('');
  const { user } = useAuth(); const { deletePost } = usePosts(); const router = useRouter();
  useEffect(() => { api(`/api/posts/${params.id}`).then((d) => setPost(d.post)).catch((e) => setErr(e.message)); }, [params.id]);
  if (err) return <p role="alert" className="error">{err}. <Link href="/">Back to all posts</Link></p>;
  if (!post) return <p>Loading…</p>;
  const mine = user?.id === post.authorId;
  async function remove() { if (!window.confirm('Delete this post? This cannot be undone.')) return; try { await deletePost(post!.id); router.push('/'); } catch (e: any) { setErr(e.message); } }
  return (<article><p className="meta">{post.category} · By {post.author.name}</p><h1>{post.title}</h1><div className="body">{post.content}</div>
    {mine && <p><Link className="btn" href={`/posts/${post.id}/edit`}>Edit post</Link> <button className="danger" onClick={remove}>Delete post</button></p>}</article>);
}
