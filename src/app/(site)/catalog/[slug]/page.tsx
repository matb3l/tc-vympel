import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPayload } from 'payload';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Check, Package } from 'lucide-react';
import configPromise from '../../../../../payload.config';
import { Button } from '@/components/ui/Button';
import type { Product } from '@/payload/types';

type Props = { params: Promise<{ slug: string }> };

async function getProduct(slug: string) {
  const payload = await getPayload({ config: configPromise });
  const res = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
  });
  return res.docs[0] ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.shortDescription ?? undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const images = (product.images ?? [])
    .map((i: { image: unknown }) =>
      typeof i.image === 'object' ? (i.image as { url?: string }).url : null,
    )
    .filter(Boolean) as string[];

  const category =
    typeof product.category === 'object' ? product.category : null;
  const brand =
    typeof product.brand === 'object' ? product.brand : null;

  return (
    <div className="min-h-screen bg-bg pt-20">
      <div className="container-page py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-fg-dim mb-8">
          <Link href="/" className="hover:text-fg">Главная</Link>
          <span>/</span>
          <Link href="/catalog" className="hover:text-fg">Каталог</Link>
          <span>/</span>
          <span className="text-fg-muted">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            {images.length > 0 ? (
              <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                <Image
                  src={images[0]}
                  alt={product.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            ) : (
              <div className="aspect-[4/3] bg-surface flex items-center justify-center">
                <Package size={48} className="text-fg-dim" />
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            {/* Tags */}
            <div className="flex items-center gap-2 mb-4">
              {category && (
                <Link
                  href={`/catalog?category=${category.slug}`}
                  className="text-xs text-fg-dim border border-border px-2.5 py-1 hover:text-fg"
                >
                  {category.title}
                </Link>
              )}
              {brand && (
                <Link
                  href={`/brands/${brand.slug}`}
                  className="text-xs font-mono text-chrome border border-chrome/30 px-2.5 py-1 hover:border-chrome"
                >
                  {brand.name}
                </Link>
              )}
              {product.isNew && (
                <span className="text-xs bg-chrome text-bg font-mono px-2.5 py-1">NEW</span>
              )}
            </div>

            <h1 className="headline text-3xl md:text-4xl text-fg mb-4 leading-tight">
              {product.title}
            </h1>

            {product.shortDescription && (
              <p className="text-fg-muted text-sm leading-relaxed mb-6">
                {product.shortDescription}
              </p>
            )}

            {/* Stock */}
            <div className="flex items-center gap-2 mb-8">
              <div className={`w-1.5 h-1.5 rounded-full ${product.inStock ? 'bg-success' : 'bg-fg-dim'}`} />
              <span className="text-xs text-fg-muted">
                {product.inStock ? 'В наличии на складе' : 'Под заказ'}
              </span>
              {product.minOrder && (
                <>
                  <span className="text-border">·</span>
                  <span className="text-xs text-fg-muted">мин. партия: {product.minOrder}</span>
                </>
              )}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Button size="lg" asChild className="flex-1">
                <a href={`#lead-form?product=${product.slug}`}>
                  Запросить КП по этой позиции
                </a>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <a href={`#lead-form?type=samples&product=${product.slug}`}>
                  Заказать образец
                </a>
              </Button>
            </div>

            {/* Specs */}
            {product.specs && product.specs.length > 0 && (
              <div className="border border-border">
                <div className="px-4 py-3 border-b border-border">
                  <span className="text-xs text-fg-muted uppercase tracking-wider">
                    Характеристики
                  </span>
                </div>
                <div className="divide-y divide-border">
                  {product.specs.map((s: { param: string; value: string }, i: number) => (
                    <div key={i} className="flex justify-between px-4 py-3">
                      <span className="text-xs text-fg-muted">{s.param}</span>
                      <span className="text-xs text-fg font-mono">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Applications */}
            {product.applications && product.applications.length > 0 && (
              <div className="mt-6">
                <p className="text-xs text-fg-dim uppercase tracking-wider mb-3">Применение</p>
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((a: { label: string }, i: number) => (
                    <span
                      key={i}
                      className="flex items-center gap-1.5 text-xs text-fg-muted border border-border px-2.5 py-1"
                    >
                      <Check size={10} className="text-chrome" />
                      {a.label}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 text-xs text-fg-muted hover:text-fg transition-colors"
          >
            <ArrowLeft size={13} /> Вернуться в каталог
          </Link>
        </div>
      </div>
    </div>
  );
}