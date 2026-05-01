import { organizationJsonLd } from '@/lib/seo/jsonld';
import { Hero } from '@/components/sections/Hero';
import { Categories } from '@/components/sections/Categories';
import { Brands } from '@/components/sections/Brands';
import { Cases } from '@/components/sections/Cases';
import { Geography } from '@/components/sections/Geography';
import { LeadForm } from '@/components/sections/LeadForm';
import { FAQ } from '@/components/sections/FAQ';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

/* ── Problem/Solution strip ── */
function ProblemStrip() {
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <p className="eyebrow mb-4">Зачем менять поставщика</p>
            <h2 className="headline text-3xl md:text-4xl text-fg leading-[1.05] mb-6">
              Знаем, как устроен ваш день
            </h2>
            <p className="text-fg-muted text-sm leading-relaxed mb-5">
              Импорт зашит на одного поставщика — и срывается по причинам, не зависящим от вас. Аналог
              из Китая «вроде такой же», но рецептура поплыла на третьей партии. Образцы пришлось ждать
              месяц — а тендер уже закрыт.
            </p>
            <p className="text-fg-muted text-sm leading-relaxed">
              С 1995 года мы решаем именно эти задачи. Не продаём «коробки», а закрываем
              технологическую боль предприятия — от подбора аналога до сопровождения партии в производстве.
            </p>
          </div>
          <div className="space-y-px bg-border">
            {[
              {
                n: '01',
                title: 'Стабильность поставок',
                text: 'Мульти-региональные склады, прямые контракты с заводами в ЕС и СНГ, прозрачная альтернатива при сбое.',
              },
              {
                n: '02',
                title: 'Технология под продукт',
                text: 'Подбор рецептур, образцы за 3 рабочих дня, выезд технолога на цех. Свои специалисты с опытом 15+ лет.',
              },
              {
                n: '03',
                title: 'Документы и ВЭД',
                text: 'СГР, декларации, ТУ. Берём на себя таможню и сертификацию — вы получаете готовый к закладке материал.',
              },
            ].map((item) => (
              <div key={item.n} className="bg-bg px-6 py-5 flex gap-5">
                <span className="font-mono text-xs text-chrome/50 shrink-0 pt-0.5">{item.n}</span>
                <div>
                  <div className="text-sm font-semibold text-fg mb-1.5">{item.title}</div>
                  <div className="text-xs text-fg-muted leading-relaxed">{item.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Stats strip ── */
function StatsStrip() {
  return (
    <div className="border-y border-border bg-surface-2">
      <div className="container-page py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x divide-border">
          {[
            { val: '30', label: 'лет на рынке' },
            { val: '4', label: 'эксклюзивных бренда' },
            { val: '3', label: 'склада в РФ' },
            { val: '24ч', label: 'до отгрузки' },
          ].map((s) => (
            <div key={s.label} className="md:pl-8 first:pl-0">
              <div className="font-mono text-3xl font-bold text-chrome">{s.val}</div>
              <div className="text-xs text-fg-dim mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── CTA banner ── */
function CTABanner() {
  return (
    <section className="py-20 bg-accent/5 border-y border-accent/20">
      <div className="container-page text-center">
        <h2 className="headline text-3xl md:text-4xl text-fg mb-4">
          Простой первый шаг — заявка на КП
        </h2>
        <p className="text-fg-muted text-sm mb-8 max-w-md mx-auto leading-relaxed">
          Опишите задачу, мы пришлём расчёт. На сложные позиции технолог свяжется лично.
        </p>
        <Button size="lg" asChild>
          <a href="#lead-form" className="gap-2">
            Запросить КП <ArrowRight size={16} />
          </a>
        </Button>
        <p className="mt-4 text-xs text-fg-dim">
          Или позвоните: +7 495 787-04-76 (Москва)
        </p>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <ProblemStrip />
      <Categories />
      <Brands />
      <Cases />
      <CTABanner />
      <Geography />
      <LeadForm />
      <FAQ />
    </>
  );
}