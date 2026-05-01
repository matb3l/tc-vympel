'use server';

import { z } from 'zod';
import { dispatchLead } from '@/lib/leads/pipeline';
import { headers } from 'next/headers';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email('Некорректный email'),
  company: z.string().optional(),
  phone: z.string().optional(),
});

export type CatalogRequestState = { ok: boolean; error?: string };

export async function submitCatalogRequest(
  _prev: CatalogRequestState,
  formData: FormData,
): Promise<CatalogRequestState> {
  const result = schema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    company: formData.get('company') || undefined,
    phone: formData.get('phone') || undefined,
  });

  if (!result.success) {
    const first = result.error.issues[0];
    return { ok: false, error: first?.message ?? 'Ошибка валидации' };
  }

  const reqHeaders = await headers();
  const ip = reqHeaders.get('x-forwarded-for')?.split(',')[0] ?? undefined;

  await dispatchLead({
    type: 'catalog',
    data: {
      productionTypes: [],
      interests: ['Каталог PDF'],
      volume: '—',
      name: result.data.name,
      company: result.data.company,
      phone: result.data.phone ?? '—',
      comment: `Email для отправки каталога: ${result.data.email}`,
    },
    createdAt: new Date().toISOString(),
    ip,
  });

  return { ok: true };
}