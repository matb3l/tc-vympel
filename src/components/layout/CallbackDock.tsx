'use client';

import { useState } from 'react';
import { Phone, X, MessageCircle, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { company } from '@/lib/content';

export function CallbackDock() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Popup */}
      {open && (
        <div className="bg-surface border border-border shadow-2xl shadow-black/60 p-5 w-56 rounded-sm">
          <p className="text-xs font-medium text-fg-muted mb-4">Как удобнее связаться?</p>
          <div className="space-y-2">
            <a
              href={`tel:${company.phones.msk1.replace(/\s/g, '')}`}
              className="flex items-center gap-3 text-sm text-fg-muted hover:text-fg transition-colors py-1.5"
            >
              <Phone size={14} className="text-chrome" />
              Позвонить
            </a>
            <a
              href={`https://${company.telegram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-fg-muted hover:text-fg transition-colors py-1.5"
            >
              <MessageCircle size={14} className="text-chrome" />
              Telegram
            </a>
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-3 text-sm text-fg-muted hover:text-fg transition-colors py-1.5"
            >
              <Mail size={14} className="text-chrome" />
              Email
            </a>
            <div className="hairline my-2" />
            <a
              href="#lead-form"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 text-sm text-fg-muted hover:text-fg transition-colors py-1.5"
            >
              <Phone size={14} className="text-chrome" />
              Заказать звонок
            </a>
          </div>
          <p className="text-xs text-fg-dim mt-4">
            Технолог свяжется в рабочее время в течение 1 часа.
          </p>
        </div>
      )}

      {/* FAB button */}
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'w-13 h-13 rounded-full flex items-center justify-center shadow-lg shadow-black/40 transition-all duration-200 active:scale-95',
          open ? 'bg-surface-2 text-fg' : 'bg-accent text-fg hover:bg-accent-hover',
        )}
        aria-label={open ? 'Закрыть' : 'Связаться'}
      >
        {open ? <X size={20} /> : <Phone size={20} />}
      </button>
    </div>
  );
}