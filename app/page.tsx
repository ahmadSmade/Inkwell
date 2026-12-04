"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePosts } from "@/context/PostsContext";
export default function Home() {
  const { posts, loaded, fetchPosts } = usePosts();
  const [err, setErr] = useState("");
  useEffect(() => {
    fetchPosts().catch((e) => setErr(e.message));
  }, [fetchPosts]);
  return (
    <>
      <h1>Latest writing</h1>
      {err && (
        <p role="alert" className="error">
          {err}
        </p>
      )}
      {loaded && posts.length === 0 && (
        <p>
          No posts yet. <Link href="/posts/new">Write the first one.</Link>
        </p>
      )}
      {posts.map((p) => (
        <article className="card" key={p.id}>
          <p className="meta">
            {p.category} · {new Date(p.createdAt).toLocaleDateString()}
          </p>
          <h2>
            <Link href={`/posts/${p.id}`}>{p.title}</Link>
          </h2>
          <p className="meta">By {p.author.name}</p>
        </article>
      ))}
    </>
  );
}
