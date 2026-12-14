import { z } from 'zod';
export const inquirySchema = z.object({
  full_name: z.string().trim().min(2).max(120), company_name: z.string().trim().max(160),
  email: z.string().trim().email().max(254), phone: z.string().trim().min(7).max(40),
  country: z.string().trim().min(2).max(100), product: z.enum(['PMS', 'AGO']),
  quantity: z.string().trim().min(1).max(100), message: z.string().trim().max(3000),
  trap: z.string().max(200).default(''),
});
