import './globals.css';
import { ReactNode } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { PostsProvider } from '@/context/PostsContext';
import Header from '@/components/Header';
export const metadata = { title: 'Inkwell', description: 'A small place to write.' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (<html lang="en"><body><AuthProvider><PostsProvider><Header /><main className="wrap">{children}</main></PostsProvider></AuthProvider></body></html>);
}
