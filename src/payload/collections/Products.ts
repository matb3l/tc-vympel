import type { CollectionConfig } from 'payload';

export const Products: CollectionConfig = {
  slug: 'products',
  admin: { useAsTitle: 'title', group: 'Каталог', defaultColumns: ['title', 'category', 'brand', 'inStock'] },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', label: 'Название', required: true },
    { name: 'slug', type: 'text', label: 'Slug', required: true, unique: true },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      label: 'Категория',
      required: true,
    },
    {
      name: 'brand',
      type: 'relationship',
      relationTo: 'brands',
      label: 'Бренд',
    },
    { name: 'shortDescription', type: 'textarea', label: 'Краткое описание (для карточки)' },
    {
      name: 'description',
      type: 'richText',
      label: 'Полное описание',
    },
    {
      name: 'images',
      type: 'array',
      label: 'Изображения',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    {
      name: 'specs',
      type: 'array',
      label: 'Технические характеристики',
      fields: [
        { name: 'param', type: 'text', label: 'Параметр', required: true },
        { name: 'value', type: 'text', label: 'Значение', required: true },
      ],
    },
    {
      name: 'applications',
      type: 'array',
      label: 'Применение (типы производства)',
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    {
      name: 'minOrder',
      type: 'text',
      label: 'Минимальная партия',
      admin: { description: 'Напр.: 25 кг (мешок)' },
    },
    { name: 'inStock', type: 'checkbox', label: 'В наличии', defaultValue: true },
    { name: 'isNew', type: 'checkbox', label: 'Новинка', defaultValue: false },
    {
      name: 'relatedProducts',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      label: 'Похожие позиции',
    },
  ],
};
