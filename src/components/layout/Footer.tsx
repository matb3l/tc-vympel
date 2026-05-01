import Link from 'next/link';
import { Phone, Mail } from 'lucide-react';
import { company } from '@/lib/content';

const colProduct = [
  { label: 'Функциональные белки', href: '/catalog?category=proteins' },
  { label: 'Оболочки и плёнки', href: '/catalog?category=casings' },
  { label: 'Добавки и улучшители', href: '/catalog?category=additives' },
  { label: 'Упаковка', href: '/catalog?category=packaging' },
  { label: 'Сетки', href: '/catalog?category=mesh' },
  { label: 'Маркировка', href: '/catalog?category=marking' },
];

const colCompany = [
  { label: 'О компании', href: '/about' },
  { label: 'Бренды', href: '/brands' },
  { label: 'Кейсы', href: '#cases' },
  { label: 'Блог', href: '/blog' },
  { label: 'Контакты', href: '/contacts' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg">
      <div className="container-page py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="font-mono text-lg font-bold tracking-widest text-fg mb-3">
              {company.shortName}
            </div>
            <p className="text-xs text-fg-dim leading-relaxed mb-6">
              Ингредиенты и материалы<br />для мясопереработки.<br />С 1995 года.
            </p>
            <div className="space-y-2">
              {Object.values(company.phones).map((p) => (
                <a
                  key={p}
                  href={`tel:${p.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-xs text-fg-dim hover:text-fg transition-colors"
                >
                  <Phone size={11} />
                  {p}
                </a>
              ))}
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2 text-xs text-fg-dim hover:text-fg transition-colors"
              >
                <Mail size={11} />
                {company.email}
              </a>
            </div>
          </div>

          {/* Catalog */}
          <div>
            <div className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-4">
              Каталог
            </div>
            <ul className="space-y-2.5">
              {colProduct.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-fg-dim hover:text-fg transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-4">
              Компания
            </div>
            <ul className="space-y-2.5">
              {colCompany.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-fg-dim hover:text-fg transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <div className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-4">
              Офисы
            </div>
            <div className="space-y-4">
              {['Москва', 'Нижний Новгород', 'Санкт-Петербург'].map((city) => (
                <div key={city}>
                  <div className="text-xs text-fg-muted">{city}</div>
                  <div className="text-xs text-fg-dim">Адрес уточняется</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="hairline mt-12 mb-6" />
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-fg-dim">
            © {company.foundedYear}–{year} ООО «ТЦ Вымпел»
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-xs text-fg-dim hover:text-fg transition-colors">
              Конфиденциальность
            </Link>
            <Link href="/privacy" className="text-xs text-fg-dim hover:text-fg transition-colors">
              Реквизиты
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}