import { ArrowRight } from 'lucide-react';
import { brands } from '@/lib/content';

const flagEmojis: Record<string, string> = {
  'Испания': '🇪🇸',
  'Германия': '🇩🇪',
  'Казахстан': '🇰🇿',
  'Франция': '🇫🇷',
};

export function Brands() {
  return (
    <section className="py-24 md:py-32 bg-surface" id="brands">
      <div className="container-page">
        {/* Header */}
        <div className="mb-14">
          <p className="eyebrow mb-3">Партнёры</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="headline text-3xl md:text-4xl lg:text-5xl text-fg">
              Эксклюзивно в России
            </h2>
            <p className="text-fg-muted text-sm max-w-sm md:text-right leading-relaxed">
              Не дилерство, а прямые представительства. Мы и есть канал производителя в&nbsp;РФ.
            </p>
          </div>
        </div>

        {/* Brand cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="group bg-bg p-8 md:p-10 hover:bg-surface-2 transition-colors"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="font-mono text-2xl font-bold text-fg tracking-wider mb-1">
                    {brand.name}
                  </div>
                  <div className="text-xs text-fg-dim tracking-wide flex items-center gap-1.5">
                    <span>{flagEmojis[brand.country]}</span>
                    <span>{brand.country}</span>
                    <span className="text-border">·</span>
                    <span>эксклюзивный дистрибьютор в РФ</span>
                  </div>
                </div>
                <div className="w-2 h-2 rounded-full bg-chrome mt-1.5 shrink-0" />
              </div>

              <p className="text-sm text-fg-muted leading-relaxed mb-4 font-medium uppercase tracking-wide text-xs text-chrome">
                {brand.category}
              </p>
              <p className="text-sm text-fg-muted leading-relaxed mb-4">
                {brand.about}
              </p>
              <p className="text-xs text-fg-dim border-l-2 border-accent pl-3">
                {brand.use}
              </p>

              <div className="mt-6 flex items-center gap-1 text-xs text-chrome opacity-0 group-hover:opacity-100 transition-opacity">
                <a href={`/brands/${brand.name.toLowerCase().replace(' ', '-')}`} className="flex items-center gap-1 hover:underline">
                  Все продукты бренда <ArrowRight size={11} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}