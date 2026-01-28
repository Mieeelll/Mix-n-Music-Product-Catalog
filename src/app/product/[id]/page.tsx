'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { getProductById } from '@/data/products';
import { CATEGORY_LABELS } from '@/types/product';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const id = typeof params.id === 'string' ? params.id : params.id?.[0];
  const product = id ? getProductById(id) : undefined;

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-semibold text-midnight-900">
          Product not found
        </h1>
        <Link
          href="/"
          className="mt-4 inline-block text-brass-600 underline hover:text-brass-700"
        >
          Back to catalog
        </Link>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(product.price);

  const isImagePath = typeof product.image === 'string' && product.image.startsWith('/');

  const handleAddToCart = () => {
    addItem(product.id, 1);
  };

  const handleBuyNow = () => {
    addItem(product.id, 1);
    router.push('/cart');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-midnight-600 hover:text-midnight-900"
      >
        ← Back to catalog
      </Link>

      <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-midnight-50">
          {isImagePath ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-6xl">
              {product.image}
            </div>
          )}
          {product.featured && (
            <span className="absolute right-4 top-4 rounded-md bg-brass-500 px-2.5 py-1 text-xs font-semibold text-white">
              Featured
            </span>
          )}
        </div>

        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-wider text-brass-600">
            {product.brand}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-midnight-900 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-midnight-600">
            {CATEGORY_LABELS[product.category]}
          </p>
          {product.rating != null && (
            <p className="mt-2 flex items-center gap-1 text-midnight-500">
              <span className="text-brass-500">★</span>
              {product.rating}
            </p>
          )}
          <p className="mt-4 font-display text-2xl font-semibold text-brass-600 tabular-nums">
            {formattedPrice}
          </p>
          <p className="mt-6 flex-1 text-midnight-600 leading-relaxed">
            {product.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className="rounded-lg border-2 border-midnight-900 bg-midnight-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-midnight-800"
            >
              Add to cart
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="rounded-lg border-2 border-brass-500 bg-brass-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-brass-600"
            >
              Buy now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
