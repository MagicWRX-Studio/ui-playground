'use client';

import React from 'react';
import Link from 'next/link';

export function Nav({ items = [] }: { items?: { href: string; label: string }[] }) {
  return (
    <nav className="flex items-center gap-4">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className="text-sm px-3 py-2 rounded-md hover:bg-gray-100">
          {it.label}
        </Link>
      ))}
    </nav>
  );
}
