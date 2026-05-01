import type { CollectionConfig } from 'payload';

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: { useAsTitle: 'title', group: 'Каталог', defaultColumns: ['title', 'slug', 'order'] },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', label: 'Название', required: true },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      required: true,
      unique: true,
      admin: { description: 'URL-идентификатор (латиница, дефисы)' },
    },
    { name: 'description', type: 'textarea', label: 'Описание' },
    { name: 'icon', type: 'text', label: 'Иконка (Lucide)' },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Обложка',
    },
    { name: 'order', type: 'number', label: 'Порядок', defaultValue: 0 },
  ],
};
