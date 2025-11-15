'use client';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-black text-white p-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold">Streamly</Link>
      <nav className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}
