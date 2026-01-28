import React from 'react';
import { notFound } from 'next/navigation';
import { CATEGORIES, ITEMS } from '@/lib/data';
import { Section } from '@/components/ui/Section';
import { ProductCard } from '@/components/ui/ProductCard';

// Correctly defined PageProps for Next.js 15+ (App Router)
// Note: params is a Promise in newer Next.js versions, but for simple static generation or server components, it might be awaited.
// However, to be safe with latest types:
type Params = Promise<{ category: string }>;
type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function CategoryPage({ 
    params, 
    searchParams 
}: { 
    params: Params;
    searchParams: SearchParams 
}) {
  const { category: categorySlug } = await params;
  const { showPrices } = await searchParams;
  const isPriceVisible = showPrices === 'true';
  
  const category = CATEGORIES.find((c) => c.slug === categorySlug);

  if (!category) {
    notFound();
  }

  const categoryItems = ITEMS.filter((item) => item.categoryId === category.id);

  return (
    <div className="min-h-screen pt-4 pb-12">
       {/* Header */}
      <div className="bg-stone-100 py-12 md:py-20 mb-8 border-b border-stone-200">
        <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4 capitalize">
                {category.title}
            </h1>
            <p className="text-stone-600 max-w-2xl mx-auto text-lg">
                {category.description}
            </p>
        </div>
      </div>

      {/* Items Grid */}
      <Section className="py-0">
        {categoryItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {categoryItems.map((item) => (
                <ProductCard
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    image={item.images[0]}
                    href={`/${categorySlug}/${item.id}`} 
                    price={item.price}
                    showPrice={isPriceVisible}
                />
            ))}
            </div>
        ) : (
             <div className="text-center py-20 text-stone-500">
                <p>No items found in this category yet.</p>
            </div>
        )}
      </Section>
    </div>
  );
}
