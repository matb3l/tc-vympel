import Link from 'next/link';
import Image from 'next/image';
import { Package, ArrowRight } from 'lucide-react';
import type { Product } from '@/payload/types';

export function ProductCard({ product }: { product: Product }) {
  const img =
    product.images?.[0]?.image &&
    typeof product.images[0].image === 'object'
      ? (product.images[0].image as { url?: string }).url
      : null;

  const categoryName =
    typeof product.category === 'object' ? product.category?.title : null;
  const brandName =
    typeof product.brand === 'object' ? product.brand?.name : null;

  return (
    <Link
      href={`/catalog/${product.slug}`}
      className="group bg-surface hover:bg-surface-2 transition-colors flex flex-col"
    >
      <div className="relative h-44 overflow-hidden bg-surface-2">
        {img ? (
          <Image
            src={img}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Package size={28} className="text-fg-dim" />
          </div>
        )}
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-chrome text-bg text-xs font-mono px-2 py-0.5">
            NEW
          </span>
        )}
        {!product.inStock && (
          <span className="absolute top-3 right-3 bg-surface/80 text-fg-muted text-xs px-2 py-0.5">
            Под заказ
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          {categoryName && <span className="text-xs text-fg-dim">{categoryName}</span>}
          {brandName && (
            <>
              <span className="text-border">·</span>
              <span className="text-xs font-mono text-chrome">{brandName}</span>
            </>
          )}
        </div>
        <h3 className="text-sm font-medium text-fg group-hover:text-chrome transition-colors mb-2 leading-snug">
          {product.title}
        </h3>
        {product.shortDescription && (
          <p className="text-xs text-fg-muted line-clamp-2 leading-relaxed flex-1">
            {product.shortDescription}
          </p>
        )}
        <div className="mt-4 flex items-center gap-1 text-xs text-chrome opacity-0 group-hover:opacity-100 transition-opacity">
          Подробнее <ArrowRight size={11} />
        </div>
      </div>
    </Link>
  );
}