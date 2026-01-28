import React from 'react';
import { Section } from '@/components/ui/Section';
import { ProductCard } from '@/components/ui/ProductCard';
import { CATEGORIES } from '@/lib/data';

export function CategoryPreview() {
  return (
    <Section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Our Collections</h2>
        <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CATEGORIES.map((category) => (
          <ProductCard
            key={category.id}
            title={category.title}
            description={category.description}
            image={category.image}
            href={`/${category.slug}`}
            overlay={true}
          />
        ))}
      </div>
    </Section>
  );
}
