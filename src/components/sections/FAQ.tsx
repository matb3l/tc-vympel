'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faq } from '@/lib/content';
import { cn } from '@/lib/utils';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32" id="faq">
      <div className="container-page">
        <div className="mb-14">
          <p className="eyebrow mb-3">Вопросы и ответы</p>
          <h2 className="headline text-3xl md:text-4xl lg:text-5xl text-fg">
            Часто спрашивают
          </h2>
        </div>

        <div className="max-w-3xl">
          <div className="divide-y divide-border">
            {faq.map((item, i) => (
              <div key={i}>
                <button
                  className="w-full flex items-start justify-between gap-6 py-5 text-left group"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <span
                    className={cn(
                      'text-sm md:text-base font-medium leading-snug transition-colors',
                      open === i ? 'text-fg' : 'text-fg-muted group-hover:text-fg',
                    )}
                  >
                    {item.q}
                  </span>
                  <span className="shrink-0 mt-0.5 text-chrome">
                    {open === i ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                {open === i && (
                  <div className="pb-6 pr-10">
                    <p className="text-sm text-fg-muted leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}