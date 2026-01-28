import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-stone-100 border-t border-stone-200 py-12 mt-auto">
      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center justify-center text-center space-y-4">
        <Link href="/" className="text-xl font-serif font-bold text-secondary">
          Art Maniac
        </Link>
        <p className="text-stone-500 text-sm max-w-md">
          Handmade with love. Bringing color and creativity to your spaces.
        </p>
        <div className="text-stone-400 text-xs mt-8">
          &copy; {new Date().getFullYear()} Art Maniac. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
