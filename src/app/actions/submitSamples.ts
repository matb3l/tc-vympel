'use server';

import { z } from 'zod';
import { dispatchLead } from '@/lib/leads/pipeline';
import { headers } from 'next/headers';

const schema = z.object({
  name: z.string().min(2),
  company: z.string().optional(),
  phone: z.string().min(10).regex(/^[\d\s\+\-\(\)]+$/),
  products: z.string().min(1, 'Укажите нужные позиции'),
  comment: z.string().optional(),
});

export type SamplesState = { ok: boolean; error?: string };

export async function submitSamples(
  _prev: SamplesState,
  formData: FormData,
): Promise<SamplesState> {
  const result = schema.safeParse({
    name: formData.get('name'),
    company: formData.get('company') || undefined,
    phone: formData.get('phone'),
    products: formData.get('products'),
    comment: formData.get('comment') || undefined,
  });

  if (!result.success) return { ok: false, error: 'Заполните обязательные поля.' };

  const reqHeaders = await headers();
  const ip = reqHeaders.get('x-forwarded-for')?.split(',')[0] ?? undefined;

  await dispatchLead({
    type: 'samples',
    data: {
      productionTypes: [],
      interests: [result.data.products],
      volume: '—',
      name: result.data.name,
      company: result.data.company,
      phone: result.data.phone,
      comment: result.data.comment,
    },
    createdAt: new Date().toISOString(),
    ip,
  });

  return { ok: true };
}