import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/lib/content';

export function Categories() {
  return (
    <section className="py-24 md:py-32" id="categories">
      <div className="container-page">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <p className="eyebrow mb-3">Товарные направления</p>
            <h2 className="headline text-3xl md:text-4xl lg:text-5xl text-fg">
              Что мы поставляем
            </h2>
          </div>
          <p className="text-fg-muted text-sm max-w-xs md:text-right leading-relaxed">
            Восемь направлений — закрывают весь цикл от рецептуры до отгрузки.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`/catalog?category=${cat.id}`}
              className="group relative bg-surface overflow-hidden block"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
                {/* Number badge */}
                <span className="absolute top-4 left-4 font-mono text-xs text-chrome/70">
                  {cat.n}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-semibold text-fg mb-2 group-hover:text-chrome transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-fg-muted leading-relaxed line-clamp-3">
                  {cat.description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-xs text-chrome opacity-0 group-hover:opacity-100 transition-opacity">
                  Подробнее
                  <ArrowRight size={12} />
                </div>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-fg-muted">
          Полный каталог с кодами, спецификациями и сертификатами →{' '}
          <a href="/catalog" className="text-chrome hover:underline">
            Каталог
          </a>
        </p>
      </div>
    </section>
  );
}