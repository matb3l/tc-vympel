import type { Metadata } from 'next';
import { getPayload } from 'payload';
import configPromise from '../../../../payload.config';
import { CatalogClient } from './CatalogClient';
import type { Category, Brand, Product } from '@/payload/types';

export const metadata: Metadata = {
  title: 'Каталог',
  description:
    'Полный каталог ингредиентов, оболочек, добавок и упаковки для мясопереработки. Характеристики, образцы, запрос КП.',
};

export default async function CatalogPage() {
  const payload = await getPayload({ config: configPromise });

  const [categoriesRes, brandsRes, productsRes] = await Promise.all([
    payload.find({ collection: 'categories', limit: 50, sort: 'order' }),
    payload.find({ collection: 'brands', limit: 50 }),
    payload.find({ collection: 'products', limit: 200, depth: 1 }),
  ]);

  return (
    <CatalogClient
      categories={categoriesRes.docs as unknown as Category[]}
      brands={brandsRes.docs as unknown as Brand[]}
      products={productsRes.docs as unknown as Product[]}
    />
  );
}