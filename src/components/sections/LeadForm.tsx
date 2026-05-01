'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

const PRODUCTION_TYPES = [
  'Колбасы варёные и варёно-копчёные',
  'Сырокопчёные и сыровяленые',
  'Полуфабрикаты (рубленые, в тесте)',
  'Деликатесы, ветчины, буженины',
  'Птица, мясо порционно',
  'Снековая группа',
];

const INTERESTS = [
  'Функциональные белки',
  'Оболочки и плёнки',
  'Добавки и улучшители',
  'Упаковка',
  'Сетки',
  'Маркировка',
  'Консалтинг технолога',
  'ВЭД и логистика',
];

const VOLUMES = [
  'До 5 т',
  '5–20 т',
  '20–100 т',
  '100–500 т',
  '500+ т',
];

type Step = 1 | 2 | 3 | 4;

export function LeadForm() {
  const [step, setStep] = useState<Step>(1);
  const [done, setDone] = useState(false);

  const [productionTypes, setProductionTypes] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const [volume, setVolume] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  function toggleArr(arr: string[], set: (v: string[]) => void, val: string) {
    set(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!agreed || !phone || !name) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setDone(true);
  }

  if (done) {
    return (
      <section className="py-24 bg-surface" id="lead-form">
        <div className="container-page">
          <div className="max-w-lg mx-auto text-center py-16">
            <div className="w-14 h-14 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
              <Check size={24} className="text-success" />
            </div>
            <h2 className="text-2xl font-semibold text-fg mb-3">
              Заявка ушла к нашему технологу
            </h2>
            <p className="text-fg-muted text-sm leading-relaxed">
              Свяжемся в течение рабочего дня. На срочные вопросы — звоните: +7 495 787-04-76
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 md:py-32 bg-surface" id="lead-form">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_520px] gap-16">
          {/* Left copy */}
          <div className="flex flex-col justify-center">
            <p className="eyebrow mb-4">Запрос КП</p>
            <h2 className="headline text-3xl md:text-4xl text-fg mb-6 leading-[1.05]">
              Получите КП<br />за 24 часа
            </h2>
            <p className="text-fg-muted text-sm leading-relaxed mb-8">
              Расскажите, что нужно — пришлём расчёт, образцы и спецификации с печатью. Без обязательств покупки.
            </p>
            {/* Step indicator */}
            <div className="flex items-center gap-2 flex-wrap">
              {([1, 2, 3, 4] as Step[]).map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={cn(
                      'w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold',
                      step >= s
                        ? 'bg-accent text-fg'
                        : 'bg-surface-2 text-fg-dim',
                    )}
                  >
                    {step > s ? <Check size={12} /> : s}
                  </div>
                  {s < 4 && (
                    <div
                      className={cn(
                        'h-px w-8',
                        step > s ? 'bg-accent' : 'bg-border',
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <form onSubmit={submit} className="bg-bg border border-border p-8">
            {/* Step 1 */}
            {step === 1 && (
              <div>
                <h3 className="text-base font-medium text-fg mb-6">
                  Что вы производите?
                </h3>
                <div className="space-y-2 mb-8">
                  {PRODUCTION_TYPES.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => toggleArr(productionTypes, setProductionTypes, t)}
                      className={cn(
                        'w-full text-left px-4 py-3 text-sm border transition-colors',
                        productionTypes.includes(t)
                          ? 'border-accent text-fg bg-accent/10'
                          : 'border-border text-fg-muted hover:border-fg-dim hover:text-fg',
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <Button
                  type="button"
                  className="w-full"
                  onClick={() => setStep(2)}
                  disabled={productionTypes.length === 0}
                >
                  Далее <ArrowRight size={14} />
                </Button>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div>
                <h3 className="text-base font-medium text-fg mb-6">
                  Что нужно?
                </h3>
                <div className="grid grid-cols-2 gap-2 mb-8">
                  {INTERESTS.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => toggleArr(interests, setInterests, t)}
                      className={cn(
                        'text-left px-3 py-2.5 text-xs border transition-colors',
                        interests.includes(t)
                          ? 'border-accent text-fg bg-accent/10'
                          : 'border-border text-fg-muted hover:border-fg-dim hover:text-fg',
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                    Назад
                  </Button>
                  <Button
                    type="button"
                    className="flex-1"
                    onClick={() => setStep(3)}
                    disabled={interests.length === 0}
                  >
                    Далее <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div>
                <h3 className="text-base font-medium text-fg mb-6">
                  Объём производства в месяц?
                </h3>
                <div className="space-y-2 mb-8">
                  {VOLUMES.map((v) => (
                    <button
                      type="button"
                      key={v}
                      onClick={() => setVolume(v)}
                      className={cn(
                        'w-full text-left px-4 py-3 text-sm border transition-colors',
                        volume === v
                          ? 'border-accent text-fg bg-accent/10'
                          : 'border-border text-fg-muted hover:border-fg-dim hover:text-fg',
                      )}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button type="button" variant="secondary" onClick={() => setStep(2)}>
                    Назад
                  </Button>
                  <Button
                    type="button"
                    className="flex-1"
                    onClick={() => setStep(4)}
                    disabled={!volume}
                  >
                    Далее <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 4 */}
            {step === 4 && (
              <div>
                <h3 className="text-base font-medium text-fg mb-6">
                  Контакты
                </h3>
                <div className="space-y-3 mb-6">
                  <input
                    type="text"
                    placeholder="Имя и должность *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-surface border border-border text-fg placeholder:text-fg-dim text-sm px-4 py-3 focus:outline-none focus:border-chrome transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="Компания"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-surface border border-border text-fg placeholder:text-fg-dim text-sm px-4 py-3 focus:outline-none focus:border-chrome transition-colors"
                  />
                  <input
                    type="tel"
                    placeholder="Телефон *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-surface border border-border text-fg placeholder:text-fg-dim text-sm px-4 py-3 focus:outline-none focus:border-chrome transition-colors"
                  />
                  <textarea
                    placeholder="Комментарий (свободно)"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    className="w-full bg-surface border border-border text-fg placeholder:text-fg-dim text-sm px-4 py-3 focus:outline-none focus:border-chrome transition-colors resize-none"
                  />
                </div>
                <label className="flex items-start gap-3 mb-6 cursor-pointer group">
                  <button
                    type="button"
                    onClick={() => setAgreed(!agreed)}
                    className={cn(
                      'mt-0.5 w-4 h-4 border shrink-0 flex items-center justify-center transition-colors',
                      agreed ? 'bg-accent border-accent' : 'border-border',
                    )}
                  >
                    {agreed && <Check size={10} className="text-fg" />}
                  </button>
                  <span className="text-xs text-fg-dim leading-relaxed">
                    Согласен на обработку персональных данных в соответствии с{' '}
                    <a href="/privacy" className="text-chrome hover:underline">
                      политикой конфиденциальности
                    </a>
                  </span>
                </label>
                <div className="flex gap-3">
                  <Button type="button" variant="secondary" onClick={() => setStep(3)}>
                    Назад
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={!agreed || !name || !phone || loading}
                  >
                    {loading ? 'Отправляем…' : 'Получить КП →'}
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}