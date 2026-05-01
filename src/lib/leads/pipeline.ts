import { notifyTelegram } from './notify-telegram';
import { notifyEmail } from './notify-email';
import { crmHooks } from './crm-hooks';
import type { LeadEvent } from './schema';

export async function dispatchLead(event: LeadEvent): Promise<void> {
  // 1. Notify immediately (parallel for speed)
  await Promise.allSettled([notifyTelegram(event), notifyEmail(event)]);

  // 2. CRM hooks (V2: Bitrix/amoCRM)
  for (const hook of crmHooks) {
    await hook(event).catch((err) =>
      console.error('[lead-pipeline] crm hook failed:', err),
    );
  }
}