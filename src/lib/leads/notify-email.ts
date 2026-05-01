import { Resend } from 'resend';
import type { LeadEvent } from './schema';

export async function notifyEmail(event: LeadEvent): Promise<void> {
  if (!process.env.RESEND_API_KEY) return;
  const resend = new Resend(process.env.RESEND_API_KEY);

  const to = process.env.LEADS_EMAIL_TO ?? 'sales@tcvympel.ru';
  const { data, type } = event;

  const typeLabel: Record<LeadEvent['type'], string> = {
    quote: 'Запрос КП',
    samples: 'Заказ образцов',
    catalog: 'Скачивание каталога',
    callback: 'Заказ звонка',
  };

  await resend.emails.send({
    from: 'site@tcvympel.ru',
    to,
    subject: `[Вымпел] ${typeLabel[type]} — ${data.name}`,
    html: `
      <h2>${typeLabel[type]}</h2>
      <table>
        <tr><td><b>Имя:</b></td><td>${data.name}</td></tr>
        ${data.company ? `<tr><td><b>Компания:</b></td><td>${data.company}</td></tr>` : ''}
        <tr><td><b>Телефон:</b></td><td>${data.phone}</td></tr>
        <tr><td><b>Производство:</b></td><td>${data.productionTypes.join(', ')}</td></tr>
        <tr><td><b>Интерес:</b></td><td>${data.interests.join(', ')}</td></tr>
        <tr><td><b>Объём:</b></td><td>${data.volume}</td></tr>
        ${data.comment ? `<tr><td><b>Комментарий:</b></td><td>${data.comment}</td></tr>` : ''}
        <tr><td><b>Время:</b></td><td>${new Date(event.createdAt).toLocaleString('ru-RU')}</td></tr>
      </table>
    `,
  });
}