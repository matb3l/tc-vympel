import type { LeadEvent } from './schema';

export async function notifyTelegram(event: LeadEvent): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const { data, type } = event;

  const typeLabel: Record<LeadEvent['type'], string> = {
    quote: '📋 Запрос КП',
    samples: '🧪 Заказ образцов',
    catalog: '📄 Скачивание каталога',
    callback: '📞 Заказ звонка',
  };

  const text = [
    `${typeLabel[type]}`,
    ``,
    `👤 ${data.name}${data.company ? ` · ${data.company}` : ''}`,
    `📱 ${data.phone}`,
    ``,
    `🏭 Производство: ${data.productionTypes.join(', ')}`,
    `📦 Интерес: ${data.interests.join(', ')}`,
    `📊 Объём: ${data.volume}`,
    data.comment ? `💬 ${data.comment}` : '',
    ``,
    `🕐 ${new Date(event.createdAt).toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}`,
  ]
    .filter(Boolean)
    .join('\n');

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
  });
}