import { z } from 'zod';

export const leadSchema = z.object({
  productionTypes: z.array(z.string()).min(1, 'Выберите хотя бы один тип производства'),
  interests: z.array(z.string()).min(1, 'Выберите хотя бы одно направление'),
  volume: z.string().min(1, 'Укажите объём производства'),
  name: z.string().min(2, 'Укажите имя'),
  company: z.string().optional(),
  phone: z
    .string()
    .min(10, 'Введите корректный номер телефона')
    .regex(/^[\d\s\+\-\(\)]+$/, 'Некорректный формат телефона'),
  comment: z.string().optional(),
});

export type LeadData = z.infer<typeof leadSchema>;

export type LeadEvent = {
  type: 'quote' | 'samples' | 'catalog' | 'callback';
  data: LeadData;
  createdAt: string;
  ip?: string;
};