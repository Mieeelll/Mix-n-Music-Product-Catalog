'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { getItemsWithProduct, removeItem, updateQuantity, getItemCount } = useCart();
  const items = getItemsWithProduct();
  const count = getItemCount();

  const total = items.reduce((s, { product, quantity }) => s + product.price * quantity, 0);
  const formattedTotal = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(total);

  if (count === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-semibold text-midnight-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-midnight-600">
          Add instruments from the catalog to get started.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-brass-500 px-6 py-3 font-semibold text-white hover:bg-brass-600"
        >
          Browse catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-2xl font-bold text-midnight-900 sm:text-3xl">
        Your cart
      </h1>
      <p className="mt-1 text-midnight-600">
        {count} {count === 1 ? 'item' : 'items'}
      </p>

      <ul className="mt-8 divide-y divide-midnight-200">
        {items.map(({ product, quantity }) => {
          const subtotal = product.price * quantity;
          const formattedPrice = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          }).format(product.price);
          const formattedSubtotal = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          }).format(subtotal);
          const isImagePath =
            typeof product.image === 'string' && product.image.startsWith('/');

          return (
            <li key={product.id} className="flex gap-4 py-6 sm:gap-6">
              <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-midnight-100 sm:h-28 sm:w-28">
                {isImagePath ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-2xl">
                    {product.image}
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/product/${product.id}`}
                  className="font-display font-semibold text-midnight-900 hover:text-brass-600"
                >
                  {product.name}
                </Link>
                <p className="text-sm text-midnight-600">{product.brand}</p>
                <p className="mt-1 font-semibold text-brass-600">{formattedPrice} each</p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center rounded-lg border border-midnight-200">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="px-3 py-1 text-midnight-600 hover:bg-midnight-50"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-medium">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="px-3 py-1 text-midnight-600 hover:bg-midnight-50"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display font-semibold text-midnight-900 tabular-nums">
                  {formattedSubtotal}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex flex-col items-end gap-4 border-t border-midnight-200 pt-6 sm:flex-row sm:justify-between">
        <p className="font-display text-xl font-semibold text-midnight-900 tabular-nums">
          Total: {formattedTotal}
        </p>
        <div className="flex gap-3">
          <Link
            href="/"
            className="rounded-lg border-2 border-midnight-300 px-6 py-3 font-semibold text-midnight-800 hover:bg-midnight-50"
          >
            Continue shopping
          </Link>
          <button
            type="button"
            className="rounded-lg bg-brass-500 px-6 py-3 font-semibold text-white hover:bg-brass-600"
            onClick={() => {}}
          >
            Checkout (placeholder)
          </button>
        </div>
      </div>
    </div>
  );
}
