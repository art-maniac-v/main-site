import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from './Button';

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
  href: string;
  price?: number; // Optional, logic to handle outside or inside
  showPrice?: boolean;
  aspectRatio?: 'square' | 'video' | 'portrait';
  overlay?: boolean; // For category cards where text is over image
}

export function ProductCard({
  title,
  description,
  image,
  href,
  price,
  showPrice = false,
  aspectRatio = 'square',
  overlay = false,
}: ProductCardProps) {
  return (
    <Link href={href} className="group block h-full">
      <div className={cn(
        "relative overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col",
        overlay ? "aspect-[4/5]" : ""
      )}>
        {/* Image Container */}
        <div className={cn(
          "relative w-full overflow-hidden bg-stone-200",
          aspectRatio === 'square' ? "aspect-square" : 
          aspectRatio === 'video' ? "aspect-video" : 
          aspectRatio === 'portrait' ? "aspect-[3/4]" : 
          "flex-1" // Fill for overlay mode
        )}>
          <Image
            src={image}
            alt={title}
            fill
            className={cn(
              "object-cover transition-transform duration-700 group-hover:scale-105",
              overlay ? "brightness-75 group-hover:brightness-90" : ""
            )}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Overlay Text Content */}
          {overlay && (
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white bg-gradient-to-t from-black/60 to-transparent">
              <h3 className="font-serif text-2xl font-bold mb-1">{title}</h3>
              <p className="text-white/90 text-sm line-clamp-2">{description}</p>
            </div>
          )}
        </div>

        {/* Standard Text Content (Non-overlay) */}
        {!overlay && (
          <div className="p-4 md:p-6 flex flex-col flex-1">
            <h3 className="font-serif text-xl font-bold text-secondary mb-2 group-hover:text-primary transition-colors">{title}</h3>
            <p className="text-stone-600 text-sm mb-4 line-clamp-2 flex-grow">{description}</p>
            
            <div className="flex items-center justify-between mt-auto">
              <span className="text-primary font-medium text-sm group-hover:underline decoration-wavy underline-offset-4">
                View Details
              </span>
              {showPrice && price && (
                <span className="text-secondary font-bold">
                  ₹{price}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}
