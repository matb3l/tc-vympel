import Image from 'next/image';
import { cases } from '@/lib/content';

export function Cases() {
  return (
    <section className="py-24 md:py-32" id="cases">
      <div className="container-page">
        <div className="mb-14">
          <p className="eyebrow mb-3">Результаты</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="headline text-3xl md:text-4xl lg:text-5xl text-fg">
              Что меняется,<br />когда вы переходите<br />на «Вымпел»
            </h2>
            <p className="text-fg-muted text-sm max-w-xs md:text-right leading-relaxed">
              Три истории — про логистику, рецептуру и себестоимость. Без приукрашиваний.
            </p>
          </div>
        </div>

        <div className="space-y-px bg-border">
          {cases.map((c) => (
            <div
              key={c.n}
              className="bg-bg grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-0"
            >
              {/* Text */}
              <div className="p-8 md:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="font-mono text-xs text-chrome/60">{c.n}</span>
                    <span className="text-xs text-fg-dim px-2.5 py-1 border border-border rounded-sm">
                      {c.tag}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold text-fg leading-snug mb-5">
                    {c.title}
                  </h3>
                  <p className="text-sm text-fg-muted leading-relaxed">{c.body}</p>
                </div>

                {/* Metric */}
                <div className="mt-8 pt-6 border-t border-border flex items-baseline gap-3">
                  <span className="font-mono text-4xl font-bold text-chrome">
                    {c.metric}
                  </span>
                  <span className="text-sm text-fg-muted">{c.metricCaption}</span>
                </div>
              </div>

              {/* Image */}
              <div className="relative h-56 lg:h-auto overflow-hidden">
                <Image
                  src={c.image}
                  alt={c.tag}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-bg/30" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-fg-muted mb-4">
            Хотите такой же разбор по своему производству?
          </p>
          <a
            href="#lead-form"
            className="inline-flex items-center gap-2 text-sm text-chrome hover:underline"
          >
            Запросить технолога на цех →
          </a>
        </div>
      </div>
    </section>
  );
}