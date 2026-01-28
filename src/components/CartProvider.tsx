'use client';

import { CartProvider as CartProviderInner } from '@/context/CartContext';
import Header from './Header';

export default function CartProvider({ children }: { children: React.ReactNode }) {
  return (
    <CartProviderInner>
      <Header />
      {children}
    </CartProviderInner>
  );
}
