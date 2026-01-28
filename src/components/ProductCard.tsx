'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(product.price);

  const isImagePath = typeof product.image === 'string' && product.image.startsWith('/');

  return (
    <Link href={`/product/${product.id}`} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-brass-500 focus-visible:ring-offset-2 rounded-xl">
    <article
      className="group relative flex flex-col overflow-hidden rounded-xl border border-midnight-200/50 bg-white shadow-card transition-all duration-300 hover:border-midnight-300/60 hover:shadow-card-hover hover:-translate-y-0.5"
      data-featured={product.featured ?? undefined}
    >
      {product.featured && (
        <span
          className="absolute right-3 top-3 z-10 rounded-md bg-brass-500 px-2.5 py-1 text-xs font-semibold text-white shadow"
          aria-hidden
        >
          Featured
        </span>
      )}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-b from-midnight-50 to-midnight-100/40 transition-colors duration-300 group-hover:from-brass-50/60 group-hover:to-brass-100/40">
        {isImagePath ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="text-5xl sm:text-6xl transition-transform duration-300 group-hover:scale-110"
              role="img"
              aria-hidden
            >
              {product.image}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brass-600">
          {product.brand}
        </p>
        <h2 className="font-display text-lg font-semibold leading-tight text-midnight-900">
          {product.name}
        </h2>
        <p className="line-clamp-2 min-h-[2.5rem] flex-1 text-sm leading-relaxed text-midnight-600">
          {product.description}
        </p>
        <div className="mt-1 flex items-center justify-between gap-2">
          {product.rating != null && (
            <span className="inline-flex items-center gap-1 text-sm text-midnight-500">
              <span className="text-brass-500" aria-hidden>★</span>
              {product.rating}
            </span>
          )}
          <p className="ml-auto font-display text-lg font-semibold text-brass-600 tabular-nums">
            {formattedPrice}
          </p>
        </div>
      </div>
    </article>
    </Link>
  );
}
