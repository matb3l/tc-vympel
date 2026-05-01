import type { CollectionConfig } from 'payload';

export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    useAsTitle: 'name',
    group: 'Заявки',
    defaultColumns: ['name', 'type', 'phone', 'company', 'createdAt'],
    pagination: { defaultLimit: 50 },
  },
  access: { read: () => true, create: () => true },
  fields: [
    {
      name: 'type',
      type: 'select',
      label: 'Тип заявки',
      required: true,
      options: [
        { label: '📋 Запрос КП', value: 'quote' },
        { label: '🧪 Заказ образцов', value: 'samples' },
        { label: '📄 Скачивание каталога', value: 'catalog' },
        { label: '📞 Заказ звонка', value: 'callback' },
      ],
    },
    { name: 'name', type: 'text', label: 'Имя', required: true },
    { name: 'company', type: 'text', label: 'Компания' },
    { name: 'phone', type: 'text', label: 'Телефон', required: true },
    { name: 'email', type: 'email', label: 'Email' },
    {
      name: 'productionTypes',
      type: 'array',
      label: 'Тип производства',
      fields: [{ name: 'value', type: 'text', required: true }],
    },
    {
      name: 'interests',
      type: 'array',
      label: 'Направления интереса',
      fields: [{ name: 'value', type: 'text', required: true }],
    },
    { name: 'volume', type: 'text', label: 'Объём производства' },
    { name: 'productSlug', type: 'text', label: 'Позиция из каталога (если есть)' },
    { name: 'comment', type: 'textarea', label: 'Комментарий' },
    { name: 'ip', type: 'text', label: 'IP', admin: { readOnly: true } },
  ],
  timestamps: true,
};
