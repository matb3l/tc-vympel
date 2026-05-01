import type { CollectionConfig } from 'payload';

export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email', group: 'Администрация' },
  auth: true,
  fields: [
    { name: 'name', type: 'text', label: 'Имя' },
  ],
};
