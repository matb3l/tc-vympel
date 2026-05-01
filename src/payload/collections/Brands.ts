import type { CollectionConfig } from 'payload';

export const Brands: CollectionConfig = {
  slug: 'brands',
  admin: { useAsTitle: 'name', group: 'Каталог', defaultColumns: ['name', 'country', 'slug'] },
  access: { read: () => true },
  fields: [
    { name: 'name', type: 'text', label: 'Название бренда', required: true },
    { name: 'slug', type: 'text', label: 'Slug', required: true, unique: true },
    { name: 'country', type: 'text', label: 'Страна', required: true },
    { name: 'category', type: 'text', label: 'Категория продукции' },
    { name: 'about', type: 'textarea', label: 'О бренде' },
    { name: 'use', type: 'textarea', label: 'Применение' },
    { name: 'logo', type: 'upload', relationTo: 'media', label: 'Логотип' },
    { name: 'coverImage', type: 'upload', relationTo: 'media', label: 'Обложка' },
    { name: 'featured', type: 'checkbox', label: 'На главной', defaultValue: false },
    {
      name: 'website',
      type: 'text',
      label: 'Сайт производителя',
      admin: { description: 'https://...' },
    },
  ],
};
