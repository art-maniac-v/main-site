import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { CATEGORIES, ITEMS } from '@/lib/data';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

type Params = Promise<{ category: string; slug: string }>;
type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function ItemPage({ 
    params, 
    searchParams 
}: { 
    params: Params;
    searchParams: SearchParams 
}) {
  const { category: categorySlug, slug: itemId } = await params;
  const { showPrices } = await searchParams;
  const isPriceVisible = showPrices === 'true';

  const category = CATEGORIES.find((c) => c.slug === categorySlug);
  const item = ITEMS.find((i) => i.id === itemId); // We used ID in URL

  if (!category || !item) {
    notFound();
  }

  // Check if this is Rangoli for video requirement
  const isRangoli = category.slug === 'rangoli';

  return (
    <div className="min-h-screen pb-12 bg-white">
      {/* Breadcrumb-ish / Back */}
       <div className="bg-stone-50 py-4 border-b border-stone-100">
        <div className="container mx-auto px-4 md:px-6">
            <span className="text-sm text-stone-500 capitalize">
                Home / <span className="text-primary">{category.title}</span> / {item.title}
            </span>
        </div>
      </div>

      <Section className="py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Gallery */}
            <div className="space-y-4">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-stone-100 shadow-sm border border-stone-100">
                    <Image
                        src={item.images[0]}
                        alt={item.title}
                        fill
                        className="object-cover"
                    />
                </div>
                {item.images.length > 1 && (
                    <div className="grid grid-cols-4 gap-4">
                        {item.images.map((img, idx) => (
                             <div key={idx} className="relative aspect-square w-full overflow-hidden rounded-lg bg-stone-100 cursor-pointer hover:opacity-80 transition-opacity">
                                <Image
                                    src={img}
                                    alt={`${item.title} view ${idx + 1}`}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Right: Details */}
            <div className="flex flex-col space-y-6">
                <div>
                     <h1 className="text-3xl md:text-4xl font-serif font-bold text-secondary mb-2">{item.title}</h1>
                     <p className="text-lg text-primary font-medium">{category.title} Collection</p>
                </div>

                {isPriceVisible && (
                     <div className="text-2xl font-bold text-stone-800">
                        ₹{item.price}
                    </div>
                )}

                <div className="prose prose-stone max-w-none">
                    <p className="text-stone-600 leading-relaxed text-lg">
                        {item.longDescription}
                    </p>
                </div>

                {/* Specs */}
                <div className="bg-stone-50 rounded-xl p-6 space-y-3 border border-stone-100">
                    <h3 className="font-serif font-bold text-secondary mb-2">Specifications</h3>
                    {item.specifications.size && (
                         <div className="flex justify-between border-b border-stone-200 pb-2 last:border-0 last:pb-0">
                            <span className="text-stone-500">Size</span>
                            <span className="font-medium text-stone-800">{item.specifications.size}</span>
                        </div>
                    )}
                    {item.specifications.material && (
                         <div className="flex justify-between border-b border-stone-200 pb-2 last:border-0 last:pb-0">
                            <span className="text-stone-500">Material</span>
                            <span className="font-medium text-stone-800">{item.specifications.material}</span>
                        </div>
                    )}
                     {item.specifications.colors && (
                         <div className="flex justify-between border-b border-stone-200 pb-2 last:border-0 last:pb-0">
                            <span className="text-stone-500">Colors</span>
                            <span className="font-medium text-stone-800">{item.specifications.colors.join(', ')}</span>
                        </div>
                    )}
                </div>

                {/* Custom Order Message */}
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center space-y-2">
                    <p className="font-medium text-primary text-lg">Custom Orders Welcomed!</p>
                    <p className="text-sm text-stone-600">Want this in a different size or color? Getting in touch is easy.</p>
                    <div className="pt-2">
                         <a href="https://www.instagram.com/_art.maniac._/" target="_blank" rel="noopener noreferrer">
                             <Button size="lg" className="w-full sm:w-auto">
                                Contact for Custom Order
                             </Button>
                         </a>
                    </div>
                </div>
            </div>
        </div>
      </Section>
        
      {/* Video Section for Rangoli */}
      {isRangoli && item.video && (
          <Section className="bg-stone-50 py-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-center text-secondary mb-8">See it in Motion</h2>
             <div className="max-w-4xl mx-auto bg-black rounded-2xl overflow-hidden shadow-2xl aspect-video">
                <video controls className="w-full h-full">
                    <source src={item.video} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>
          </Section>
      )}

    </div>
  );
}
