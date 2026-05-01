import type { LeadEvent } from './schema';

type CrmHook = (event: LeadEvent) => Promise<void>;

// Extension point: add CRM webhooks here (Bitrix24, amoCRM, etc.)
// Each hook is called after DB write + Telegram + email.
// V1 → empty. V2 → push Bitrix24 contact + deal.
export const crmHooks: CrmHook[] = [];