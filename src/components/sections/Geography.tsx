import Image from 'next/image';
import { MapPin, Clock, Phone } from 'lucide-react';
import { branches, deliveryRows } from '@/lib/content';

export function Geography() {
  return (
    <section className="py-24 md:py-32 bg-surface" id="geography">
      <div className="container-page">
        <div className="mb-14">
          <p className="eyebrow mb-3">Логистика</p>
          <h2 className="headline text-3xl md:text-4xl lg:text-5xl text-fg">
            Три склада.<br />Вся Россия.
          </h2>
          <p className="mt-4 text-fg-muted text-sm max-w-md leading-relaxed">
            Не «доставим в любую точку», а конкретные сроки от конкретного склада. Без сюрпризов.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Branches */}
          <div className="space-y-px bg-border">
            {branches.map((branch) => (
              <div key={branch.city} className="bg-bg p-6 md:p-8">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-fg">{branch.city}</div>
                    <div className="text-xs text-fg-dim">{branch.role}</div>
                  </div>
                </div>
                <div className="space-y-1.5 pl-5">
                  <div className="flex items-center gap-2 text-xs text-fg-muted">
                    <MapPin size={11} className="text-chrome" />
                    {branch.address}
                  </div>
                  {branch.phones.map((p) => (
                    <div key={p} className="flex items-center gap-2 text-xs text-fg-muted">
                      <Phone size={11} className="text-chrome" />
                      <a href={`tel:${p}`} className="hover:text-fg transition-colors">
                        {p}
                      </a>
                    </div>
                  ))}
                  <div className="flex items-start gap-2 text-xs text-fg-dim pt-1">
                    <Clock size={11} className="text-chrome mt-0.5 shrink-0" />
                    {branch.note}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: image + delivery table */}
          <div className="flex flex-col gap-6">
            {/* Warehouse image */}
            <div className="relative h-44 rounded-sm overflow-hidden">
              <Image
                src="/images/geography/warehouse.jpg"
                alt="Склад ТЦ Вымпел"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-bg/40" />
            </div>

            {/* Delivery table */}
            <div className="bg-bg border border-border rounded-sm overflow-hidden">
              <div className="px-5 py-3 border-b border-border">
                <span className="text-xs text-fg-muted">Ориентировочные сроки доставки</span>
              </div>
              <div className="divide-y divide-border">
                {deliveryRows.map(([region, time]) => (
                  <div
                    key={region}
                    className="flex items-center justify-between px-5 py-2.5"
                  >
                    <span className="text-sm text-fg-muted">{region}</span>
                    <span className="font-mono text-sm text-chrome">{time}</span>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 border-t border-border">
                <p className="text-xs text-fg-dim">
                  Рефрижераторный транспорт, ПЭК, Деловые Линии, СДЭК или самовывоз.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}