import React from 'react';
import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

export function TrustSection() {
  return (
    <Section className="bg-stone-100 rounded-3xl mx-4 my-8 md:mx-auto md:max-w-6xl">
       <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
            <div className="flex-1 text-center md:text-left space-y-4">
                <h2 className="text-3xl font-serif font-bold text-secondary">Why Trust Art Maniac?</h2>
                <p className="text-stone-600 leading-relaxed">
                    Every piece is handcrafted with meticulous attention to detail. We believe in quality over quantity, ensuring each artwork is a unique masterpiece. Join our community of happy art lovers.
                </p>
                <Link href="/reviews">
                    <Button variant="outline" className="mt-4">
                        View Happy Reviews
                    </Button>
                </Link>
            </div>
            
            <div className="flex-1 relative h-64 w-full rounded-2xl overflow-hidden bg-stone-200 shadow-inner group">
                {/* A collage or single trusted image */}
                 {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                    src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2671&auto=format&fit=crop" 
                    alt="Artist at work" 
                    className="object-cover w-full h-full opacity-90 group-hover:scale-105 transition-transform duration-700"
                />
            </div>
       </div>
    </Section>
  );
}
