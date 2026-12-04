'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
export default function Header() {
  const { user, loading, logout } = useAuth();
  return (<header className="top"><div className="wrap"><Link href="/" className="brand">Inkwell</Link>
    <nav>{loading ? null : user ? (<><span>{user.name}</span><Link href="/posts/new">Write a post</Link><button className="ghost" onClick={logout}>Log out</button></>)
      : (<><Link href="/login">Log in</Link><Link href="/register" className="btn">Create account</Link></>)}</nav></div></header>);
}
