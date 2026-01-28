'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { getItemCount } = useCart();
  const count = getItemCount();

  return (
    <header className="sticky top-0 z-20 border-b border-midnight-200/60 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-tight text-midnight-900 transition-colors hover:text-brass-600 sm:text-2xl"
        >
          Mix n&apos; Music
        </Link>
        <Link
          href="/cart"
          className="relative flex items-center gap-1 rounded-lg px-3 py-2 text-midnight-700 transition-colors hover:bg-midnight-50 hover:text-midnight-900"
          aria-label={`Cart, ${count} items`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
            aria-hidden
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {count > 0 && (
            <span
              className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brass-500 px-1.5 text-xs font-semibold text-white"
              aria-hidden
            >
              {count > 99 ? '99+' : count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
