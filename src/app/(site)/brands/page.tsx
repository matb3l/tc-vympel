import type { Metadata } from 'next';
import { getPayload } from 'payload';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import configPromise from '../../../../payload.config';

export const metadata: Metadata = {
  title: 'Бренды',
  description:
    'Эксклюзивные представительства PROMAR, Jelu, Bidar, NDV Foods в России. Прямые контракты с производителями.',
};

export default async function BrandsPage() {
  const payload = await getPayload({ config: configPromise });
  const { docs: brands } = await payload.find({ collection: 'brands', limit: 50, depth: 1 });

  const flagEmojis: Record<string, string> = {
    Испания: '🇪🇸', Германия: '🇩🇪', Казахстан: '🇰🇿', Франция: '🇫🇷',
  };

  return (
    <div className="min-h-screen bg-bg pt-20">
      <div className="border-b border-border bg-surface pb-10 pt-8">
        <div className="container-page">
          <p className="eyebrow mb-3">Партнёры</p>
          <h1 className="headline text-3xl md:text-5xl text-fg">Эксклюзивно в России</h1>
          <p className="mt-4 text-fg-muted text-sm max-w-md leading-relaxed">
            Не дилерство, а прямые представительства. Мы и есть канал производителя в РФ.
          </p>
        </div>
      </div>

      <div className="container-page py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {brands.map((brand) => {
            const cover =
              typeof brand.coverImage === 'object'
                ? (brand.coverImage as { url?: string }).url
                : null;

            return (
              <Link
                key={brand.id}
                href={`/brands/${brand.slug}`}
                className="group bg-surface hover:bg-surface-2 transition-colors"
              >
                {cover && (
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={cover}
                      alt={brand.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
                  </div>
                )}
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-4">
                    {brand.country && (
                      <span className="text-lg">{flagEmojis[brand.country] ?? '🌍'}</span>
                    )}
                    <span className="font-mono text-2xl font-bold text-fg tracking-wider">
                      {brand.name}
                    </span>
                  </div>
                  {brand.category && (
                    <p className="text-xs text-chrome uppercase tracking-wide mb-3">
                      {brand.category}
                    </p>
                  )}
                  {brand.about && (
                    <p className="text-sm text-fg-muted leading-relaxed line-clamp-3">
                      {brand.about}
                    </p>
                  )}
                  <div className="mt-6 flex items-center gap-1 text-xs text-chrome opacity-0 group-hover:opacity-100 transition-opacity">
                    Все продукты бренда <ArrowRight size={11} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {brands.length === 0 && (
          <p className="text-center text-fg-muted py-16 text-sm">
            Бренды ещё не добавлены. Добавьте их в{' '}
            <Link href="/admin/collections/brands" className="text-chrome hover:underline">
              админ-панели
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}