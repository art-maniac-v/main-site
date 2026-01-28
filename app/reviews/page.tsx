import React from 'react';
import Image from 'next/image';
import { Section } from '@/components/ui/Section';
import { REVIEWS } from '@/lib/data';
import { Star } from 'lucide-react';

export default function ReviewsPage() {
  return (
    <div className="min-h-screen pb-12">
        <div className="bg-secondary text-white py-16 md:py-24 mb-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Client Love</h1>
                <p className="text-lg text-white/80 max-w-2xl mx-auto">
                    Nothing makes us happier than seeing our art in your beautiful homes.
                </p>
            </div>
        </div>

        <Section>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {REVIEWS.map((review) => (
                    <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-stone-100 flex flex-col items-center text-center space-y-4">
                         <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-stone-50 shadow-sm">
                             {/* eslint-disable-next-line @next/next/no-img-element */}
                             <img 
                                src={review.image || "https://ui-avatars.com/api/?name=" + review.author} 
                                alt={review.author} 
                                className="object-cover w-full h-full"
                            />
                         </div>
                         
                         <div>
                             <h3 className="font-serif font-bold text-lg text-secondary">{review.author}</h3>
                             <div className="flex items-center justify-center gap-1 text-primary mt-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} strokeWidth={i < review.rating ? 0 : 2} />
                                ))}
                             </div>
                         </div>

                         <blockquote className="text-stone-600 italic leading-relaxed relative">
                             <span className="text-4xl text-stone-200 absolute -top-4 -left-2 font-serif">“</span>
                             {review.text}
                             <span className="text-4xl text-stone-200 absolute -bottom-4 -right-2 font-serif">”</span>
                         </blockquote>
                    </div>
                ))}
            </div>
        </Section>
    </div>
  );
}
