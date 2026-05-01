import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { YandexMetrika } from '@/lib/analytics/metrika';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'ТЦ «Вымпел» — ингредиенты и материалы для мясопереработки с 1995 года',
    template: '%s | ТЦ «Вымпел»',
  },
  description:
    'Эксклюзивные европейские бренды функциональных белков, оболочек, добавок и упаковки. Поставки от 1 партии, отгрузка из Москвы, Нижнего Новгорода, Санкт-Петербурга.',
  openGraph: {
    title: 'ТЦ «Вымпел» — поставки для мясопереработки, проверенные 30 годами',
    description:
      'PROMAR, Jelu, Bidar, NDV Foods — эксклюзивно в РФ. Образцы за 3 дня, КП за 24 часа.',
    images: [{ url: '/images/og/og-main.jpg', width: 1200, height: 630 }],
    locale: 'ru_RU',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-bg text-fg antialiased">
        {children}
        <YandexMetrika />
      </body>
    </html>
  );
}
