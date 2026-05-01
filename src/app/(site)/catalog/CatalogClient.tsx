'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, SlidersHorizontal, X, ArrowRight, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Category, Brand, Product } from '@/payload/types';

interface Props {
  categories: Category[];
  brands: Brand[];
  products: Product[];
}

export function CatalogClient({ categories, brands, products }: Props) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeBrand, setActiveBrand] = useState<string>('all');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.shortDescription ?? '').toLowerCase().includes(q);

      const matchCat =
        activeCategory === 'all' ||
        (typeof p.category === 'object' && p.category?.slug === activeCategory);

      const matchBrand =
        activeBrand === 'all' ||
        (typeof p.brand === 'object' && p.brand?.slug === activeBrand);

      return matchSearch && matchCat && matchBrand;
    });
  }, [products, search, activeCategory, activeBrand]);

  const hasFilters = activeCategory !== 'all' || activeBrand !== 'all' || search;

  function clearFilters() {
    setSearch('');
    setActiveCategory('all');
    setActiveBrand('all');
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Page header */}
      <div className="border-b border-border bg-surface pt-24 pb-10">
        <div className="container-page">
          <p className="eyebrow mb-3">Товарный каталог</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h1 className="headline text-3xl md:text-5xl text-fg">Каталог</h1>
            <p className="text-fg-muted text-sm max-w-xs">
              {products.length} позиций · образцы бесплатно · КП за 24 часа
            </p>
          </div>
        </div>
      </div>

      <div className="container-page py-10">
        {/* Search + filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-dim" />
            <input
              type="search"
              placeholder="Поиск по каталогу…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-surface border border-border text-fg placeholder:text-fg-dim text-sm pl-10 pr-4 py-2.5 focus:outline-none focus:border-chrome transition-colors"
            />
          </div>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 text-sm border transition-colors shrink-0',
              filtersOpen
                ? 'border-chrome text-fg bg-surface'
                : 'border-border text-fg-muted hover:text-fg',
            )}
          >
            <SlidersHorizontal size={14} />
            Фильтры
          </button>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 px-3 text-xs text-fg-muted hover:text-fg shrink-0"
            >
              <X size={12} /> Сбросить
            </button>
          )}
        </div>

        {/* Filter panels */}
        {filtersOpen && (
          <div className="mb-8 p-5 bg-surface border border-border grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Categories */}
            <div>
              <p className="text-xs text-fg-dim uppercase tracking-wider mb-3">Категория</p>
              <div className="flex flex-wrap gap-2">
                {[{ slug: 'all', title: 'Все' }, ...categories].map((c) => (
                  <button
                    key={c.slug}
                    onClick={() => setActiveCategory(c.slug)}
                    className={cn(
                      'px-3 py-1.5 text-xs border transition-colors',
                      activeCategory === c.slug
                        ? 'border-chrome text-fg bg-chrome/10'
                        : 'border-border text-fg-muted hover:text-fg',
                    )}
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            </div>
            {/* Brands */}
            <div>
              <p className="text-xs text-fg-dim uppercase tracking-wider mb-3">Бренд</p>
              <div className="flex flex-wrap gap-2">
                {([{ slug: 'all', name: 'Все' }, ...brands] as Array<Brand | { slug: string; name: string }>).map((b) => (
                  <button
                    key={b.slug}
                    onClick={() => setActiveBrand(b.slug)}
                    className={cn(
                      'px-3 py-1.5 text-xs border transition-colors font-mono',
                      activeBrand === b.slug
                        ? 'border-chrome text-fg bg-chrome/10'
                        : 'border-border text-fg-muted hover:text-fg',
                    )}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results count */}
        <p className="text-xs text-fg-dim mb-6">
          Найдено: <span className="text-chrome font-mono">{filtered.length}</span> позиций
        </p>

        {/* Products grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <Package size={32} className="mx-auto mb-4 text-fg-dim" />
            <p className="text-fg-muted text-sm">Ничего не найдено. Попробуйте другой запрос.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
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
      {/* Image */}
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

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          {categoryName && (
            <span className="text-xs text-fg-dim">{categoryName}</span>
          )}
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
