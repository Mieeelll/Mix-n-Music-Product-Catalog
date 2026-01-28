'use client';

import { Product } from '@/types/product';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-midnight-200 bg-midnight-50/50 py-20 px-6 text-center"
        role="status"
        aria-live="polite"
      >
        <span className="text-4xl mb-4 opacity-60" role="img" aria-hidden>
          🎵
        </span>
        <p className="font-display text-xl font-medium text-midnight-700">
          No instruments in this category
        </p>
        <p className="mt-2 text-sm text-midnight-500">
          Try another category or view all instruments.
        </p>
      </div>
    );
  }

  return (
    <ul
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      role="list"
    >
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
