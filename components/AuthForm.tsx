'use client';
import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
export default function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const { login, register } = useAuth(); const router = useRouter();
  const [v, setV] = useState({ name: '', email: '', password: '' }); const [err, setErr] = useState('');
  async function submit(e: FormEvent) { e.preventDefault(); setErr('');
    try { mode === 'login' ? await login({ email: v.email, password: v.password }) : await register(v); router.push('/'); } catch (x: any) { setErr(x.message); } }
  const isReg = mode === 'register';
  return (<><h1>{isReg ? 'Create your account' : 'Log in'}</h1><form onSubmit={submit}>
    {isReg && <label>Name<input required value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} /></label>}
    <label>Email<input type="email" required value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} /></label>
    <label>Password<input type="password" required minLength={isReg ? 8 : 1} value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} /></label>
    {err && <p role="alert" className="error">{err}</p>}<button>{isReg ? 'Create account' : 'Log in'}</button></form>
    <p>{isReg ? <>Have an account? <Link href="/login">Log in</Link></> : <>New here? <Link href="/register">Create an account</Link></>}</p></>);
}
