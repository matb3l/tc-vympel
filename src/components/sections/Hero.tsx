import Image from 'next/image';
import { ArrowRight, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { heroStats } from '@/lib/content';

export function Hero() {
  return (
    <section className="relative min-h-svh flex flex-col justify-end overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/hero/hero-main.jpg"
        alt="Производство мясной продукции"
        fill
        priority
        fetchPriority="high"
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg/60 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative container-page pb-16 pt-32 md:pb-24">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <p className="eyebrow mb-6">
            С {new Date().getFullYear() - 1995} лет для тех, кто кормит страну
          </p>

          {/* H1 */}
          <h1 className="headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-fg mb-6 leading-[0.95]">
            Ингредиенты и&nbsp;материалы,<br className="hidden md:block" />
            на&nbsp;которых стоит<br className="hidden md:block" />
            ваше производство
          </h1>

          {/* Sub */}
          <p className="text-fg-muted text-base md:text-lg max-w-xl mb-10 leading-relaxed">
            Эксклюзивные представители PROMAR, Jelu, Bidar и&nbsp;NDV Foods в&nbsp;России. Функциональные белки, оболочки,
            добавки, упаковка — со склада в&nbsp;Москве за&nbsp;24&nbsp;часа.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-14">
            <Button size="lg" asChild>
              <a href="#lead-form" className="gap-2">
                Запросить персональное КП
                <ArrowRight size={16} />
              </a>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <a href="#lead-form" className="gap-2">
                <FlaskConical size={16} />
                Заказать бесплатные образцы
              </a>
            </Button>
          </div>

          {/* Stat bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-sm overflow-hidden">
            {heroStats.map((stat) => (
              <div
                key={stat.caption}
                className="bg-surface/80 backdrop-blur-sm px-5 py-4"
              >
                <div className="font-mono text-3xl font-bold text-fg leading-none mb-1">
                  {stat.value}
                  <span className="text-chrome text-lg ml-0.5">{stat.unit}</span>
                </div>
                <div className="text-xs text-fg-muted leading-tight">{stat.caption}</div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-fg-dim">
            Ответ технолога — в течение рабочего дня. Без обязательств и спама.
          </p>
        </div>
      </div>
    </section>
  );
}