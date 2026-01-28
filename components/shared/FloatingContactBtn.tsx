import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function FloatingContactBtn() {
  return (
    <a
      href="https://www.instagram.com/_art.maniac._/"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
      aria-label="Contact on Instagram"
    >
      <div className="relative group">
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-white text-secondary text-sm font-medium rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block pointer-events-none">
          Contact Us
        </span>
        <div className="bg-primary text-white p-4 rounded-full shadow-lg hover:shadow-2xl hover:bg-accent transition-all duration-300 hover:scale-110 flex items-center justify-center">
            <MessageCircle size={28} />
        </div>
      </div>
    </a>
  );
}
