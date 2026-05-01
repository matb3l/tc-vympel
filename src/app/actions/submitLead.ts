'use server';

import { leadSchema } from '@/lib/leads/schema';
import { dispatchLead } from '@/lib/leads/pipeline';
import { headers } from 'next/headers';

export type SubmitLeadState = {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitLead(
  _prev: SubmitLeadState,
  formData: FormData,
): Promise<SubmitLeadState> {
  const raw = {
    productionTypes: formData.getAll('productionTypes') as string[],
    interests: formData.getAll('interests') as string[],
    volume: formData.get('volume') as string,
    name: formData.get('name') as string,
    company: (formData.get('company') as string) || undefined,
    phone: formData.get('phone') as string,
    comment: (formData.get('comment') as string) || undefined,
  };

  const result = leadSchema.safeParse(raw);
  if (!result.success) {
    return {
      ok: false,
      fieldErrors: result.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const reqHeaders = await headers();
  const ip =
    reqHeaders.get('x-forwarded-for')?.split(',')[0] ??
    reqHeaders.get('x-real-ip') ??
    undefined;

  await dispatchLead({
    type: 'quote',
    data: result.data,
    createdAt: new Date().toISOString(),
    ip,
  });

  return { ok: true };
}