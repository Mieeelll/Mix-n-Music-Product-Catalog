import type { Metadata } from 'next';
import { Playfair_Display, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import CartProvider from '@/components/CartProvider';

const display = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const body = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Mix n' Music",
  description: "Browse guitars, keyboards, drums, strings, wind instruments, and accessories at Mix n' Music.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} scroll-smooth`}>
      <body className="min-h-screen font-body antialiased text-midnight-800">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
