import type { GlobalConfig } from 'payload';

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Настройки сайта',
  admin: { group: 'Глобальные настройки' },
  fields: [
    {
      name: 'phones',
      type: 'group',
      label: 'Телефоны',
      fields: [
        { name: 'msk1', type: 'text', label: 'Москва 1', defaultValue: '+7 495 787-04-76' },
        { name: 'msk2', type: 'text', label: 'Москва 2', defaultValue: '+7 495 660-87-90' },
        { name: 'nn', type: 'text', label: 'Нижний Новгород', defaultValue: '+7 831 245-31-42' },
        { name: 'spb', type: 'text', label: 'Санкт-Петербург' },
      ],
    },
    { name: 'email', type: 'email', label: 'Email для КП', defaultValue: 'sales@tcvympel.ru' },
    { name: 'telegram', type: 'text', label: 'Telegram', defaultValue: 't.me/tcvympel' },
    {
      name: 'addresses',
      type: 'array',
      label: 'Офисы и склады',
      fields: [
        { name: 'city', type: 'text', label: 'Город', required: true },
        { name: 'address', type: 'text', label: 'Адрес' },
        { name: 'role', type: 'text', label: 'Роль (напр.: головной офис)' },
      ],
    },
    {
      name: 'seoTitle',
      type: 'text',
      label: 'SEO заголовок по умолчанию',
      defaultValue: 'ТЦ «Вымпел» — ингредиенты и материалы для мясопереработки',
    },
    { name: 'seoDescription', type: 'textarea', label: 'SEO описание по умолчанию' },
  ],
};