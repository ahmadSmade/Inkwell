'use client';
import { useState, FormEvent } from 'react';
export default function PostForm({ initial, onSubmit, label }: { initial?: { title: string; content: string; category: string }; onSubmit: (v: { title: string; content: string; category: string }) => Promise<void>; label: string }) {
  const [v, setV] = useState(initial ?? { title: '', content: '', category: 'General' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) { e.preventDefault(); setBusy(true); setErr(''); try { await onSubmit(v); } catch (x: any) { setErr(x.message); setBusy(false); } }
  return (<form onSubmit={submit}>
    <label>Title<input required minLength={3} value={v.title} onChange={(e) => setV({ ...v, title: e.target.value })} /></label>
    <label>Category<input required value={v.category} onChange={(e) => setV({ ...v, category: e.target.value })} /></label>
    <label>Story<textarea required minLength={10} rows={12} value={v.content} onChange={(e) => setV({ ...v, content: e.target.value })} /></label>
    {err && <p role="alert" className="error">{err}</p>}<button disabled={busy}>{label}</button></form>);
}
