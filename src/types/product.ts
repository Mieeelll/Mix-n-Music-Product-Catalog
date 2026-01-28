export type Category = 'guitars' | 'keyboards' | 'drums' | 'strings' | 'wind' | 'accessories';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  description: string;
  image: string;
  rating?: number;
  featured?: boolean;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  guitars: 'Guitars & Basses',
  keyboards: 'Keyboards & Pianos',
  drums: 'Drums & Percussion',
  strings: 'String Instruments',
  wind: 'Wind Instruments',
  accessories: 'Accessories',
};
