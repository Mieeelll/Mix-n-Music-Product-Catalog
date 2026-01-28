'use client';

import { useMemo, useState } from 'react';
import { Category } from '@/types/product';
import { products } from '@/data/products';
import CategoryFilter from '@/components/CategoryFilter';
import ProductGrid from '@/components/ProductGrid';

export default function CatalogPage() {
  const [category, setCategory] = useState<Category | 'all'>('all');

  const filtered = useMemo(() => {
    if (category === 'all') return products;
    return products.filter((p) => p.category === category);
  }, [category]);

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <header className="mb-12 text-center sm:mb-14">
        <h1 className="font-display text-4xl font-bold tracking-tight text-midnight-900 sm:text-5xl lg:text-6xl">
          Musical Instruments
        </h1>
        <p className="mt-3 max-w-xl mx-auto text-base sm:text-lg text-midnight-600">
          Browse guitars, keyboards, drums, strings, wind instruments, and accessories.
        </p>
        <p className="mt-1 text-sm text-midnight-500">Click any product for details and to add to cart.</p>
        <div className="mt-6 h-1 w-16 mx-auto rounded-full bg-brass-500" aria-hidden />
      </header>

      <nav
        className="sticky top-0 z-10 -mx-4 mb-8 border-b border-midnight-200/60 bg-white/70 px-4 py-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
        aria-label="Filter by category"
      >
        <div className="mx-auto max-w-6xl">
          <CategoryFilter selected={category} onSelect={setCategory} />
        </div>
      </nav>

      <main className="mx-auto max-w-6xl">
        <p className="mb-6 text-sm text-midnight-500">
          {filtered.length} {filtered.length === 1 ? 'instrument' : 'instruments'}
        </p>
        <ProductGrid products={filtered} />
      </main>

      <footer className="mt-20 border-t border-midnight-200/50 pt-8 text-center text-sm text-midnight-500">
        Mix n&apos; Music
      </footer>
    </div>
  );
}
