import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export function Hero() {
  return (
    <div className="relative h-[80vh] w-full overflow-hidden">
        {/* Background Image */}
      <Image
        src="/images/hero_background.png"
        alt="Art Maniac Studio"
        fill
        className="object-cover brightness-75 scale-105 animate-in fade-in zoom-in duration-1000"
        priority
      />
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
        <div className="max-w-3xl space-y-6 animate-in slide-in-from-bottom-8 fade-in duration-700 delay-200">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white drop-shadow-md">
            Handcrafted <br /> <span className="text-primary italic">Soul</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto font-light tracking-wide">
            Discover the beauty of handmade rangoli, portraits, and gifts. Creating timeless art for your modern home.
          </p>
          <div className="pt-4">
             <Link href="/rangoli">
                <Button size="lg" className="rounded-full">
                    Explore Collection
                </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Custom Order Banner */}
      <div className="absolute bottom-0 w-full bg-black/40 backdrop-blur-sm text-white py-3 text-center text-sm font-medium tracking-widest uppercase">
        Custom Orders Are Available and Welcomed
      </div>
    </div>
  );
}
