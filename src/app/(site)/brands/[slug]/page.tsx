import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPayload } from 'payload';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import configPromise from '../../../../../payload.config';
import { ProductCard } from '@/components/catalog/ProductCard';
import type { Product } from '@/payload/types';

type Props = { params: Promise<{ slug: string }> };

async function getBrand(slug: string) {
  const payload = await getPayload({ config: configPromise });
  const res = await payload.find({
    collection: 'brands',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  });
  return res.docs[0] ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = await getBrand(slug);
  if (!brand) return {};
  return { title: brand.name, description: brand.about ?? undefined };
}

export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const brand = await getBrand(slug);
  if (!brand) notFound();

  const payload = await getPayload({ config: configPromise });
  const { docs: products } = await payload.find({
    collection: 'products',
    where: { brand: { equals: brand.id } },
    depth: 1,
    limit: 100,
  });

  const cover =
    typeof brand.coverImage === 'object'
      ? (brand.coverImage as { url?: string }).url
      : null;

  return (
    <div className="min-h-screen bg-bg pt-20">
      {/* Hero */}
      <div className="relative border-b border-border bg-surface">
        {cover && (
          <>
            <Image
              src={cover}
              alt={brand.name}
              fill
              className="object-cover opacity-20"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-transparent" />
          </>
        )}
        <div className="relative container-page py-14">
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 text-xs text-fg-dim hover:text-fg mb-6"
          >
            <ArrowLeft size={12} /> Все бренды
          </Link>
          <div className="flex items-center gap-3 mb-4">
            {brand.country && (
              <span className="text-2xl">
                {({'Испания': '🇪🇸', 'Германия': '🇩🇪', 'Казахстан': '🇰🇿', 'Франция': '🇫🇷'} as Record<string, string>)[brand.country] ?? '🌍'}
              </span>
            )}
            <h1 className="font-mono text-4xl md:text-6xl font-bold text-fg tracking-wider">
              {brand.name}
            </h1>
          </div>
          {brand.category && (
            <p className="eyebrow mb-4">{brand.category}</p>
          )}
          {brand.about && (
            <p className="text-fg-muted text-sm leading-relaxed max-w-lg">{brand.about}</p>
          )}
          {brand.use && (
            <p className="mt-4 text-xs text-fg-dim border-l-2 border-accent pl-3 max-w-md">
              {brand.use}
            </p>
          )}
        </div>
      </div>

      {/* Products */}
      <div className="container-page py-14">
        <div className="flex items-end justify-between mb-8">
          <h2 className="headline text-2xl md:text-3xl text-fg">
            Продукция бренда
          </h2>
          <span className="font-mono text-sm text-chrome">{products.length} позиций</span>
        </div>

        {products.length === 0 ? (
          <p className="text-fg-muted text-sm py-12 text-center">
            Продукты бренда ещё не добавлены.{' '}
            <Link href="/catalog" className="text-chrome hover:underline">
              Перейти в каталог →
            </Link>
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border">
            {products.map((p) => (
              <ProductCard key={p.id} product={p as unknown as Product} />
            ))}
          </div>
        )}

        <div className="mt-10">
          <Link
            href="/brands"
            className="inline-flex items-center gap-1.5 text-xs text-fg-muted hover:text-fg"
          >
            <ArrowLeft size={12} /> Все бренды
          </Link>
        </div>
      </div>
    </div>
  );
}
