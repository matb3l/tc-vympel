'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { company } from '@/lib/content';

const nav = [
  { label: 'Каталог', href: '/catalog' },
  { label: 'Бренды', href: '/brands' },
  { label: 'Кейсы', href: '#cases' },
  { label: 'О компании', href: '/about' },
  { label: 'Контакты', href: '/contacts' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-bg/95 backdrop-blur-md border-b border-border'
          : 'bg-transparent',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-2 shrink-0">
          <span className="font-mono text-lg font-bold tracking-widest text-fg uppercase">
            {company.shortName}
          </span>
          <span className="hidden sm:block text-xs text-fg-dim tracking-wider">
            с {company.foundedYear}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-fg-muted hover:text-fg transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <a
            href={`tel:${company.phones.msk1.replace(/\s/g, '')}`}
            className="flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg transition-colors"
          >
            <Phone size={13} />
            {company.phones.msk1}
          </a>
          <Button size="sm" asChild>
            <a href="#lead-form">Запросить КП</a>
          </Button>
        </div>

        {/* Mobile burger */}
        <button
          className="lg:hidden text-fg-muted hover:text-fg"
          onClick={() => setOpen(!open)}
          aria-label="Меню"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-surface border-t border-border px-5 py-6 flex flex-col gap-5">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-base text-fg-muted hover:text-fg transition-colors"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="hairline" />
          <a
            href={`tel:${company.phones.msk1.replace(/\s/g, '')}`}
            className="flex items-center gap-2 text-fg-muted"
          >
            <Phone size={14} />
            {company.phones.msk1}
          </a>
          <Button className="w-full" onClick={() => setOpen(false)} asChild>
            <a href="#lead-form">Запросить КП</a>
          </Button>
        </div>
      )}
    </header>
  );
}