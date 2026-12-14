import { createServerFn } from '@tanstack/react-start';
import { inquirySchema } from './inquiry-schema';
export const submitInquiry = createServerFn({ method: 'POST' })
  .inputValidator((data) => inquirySchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { notifyOwner } = await import('@lovable.dev/email-js');
    const { trap, ...inquiry } = data;
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from('fuel_inquiries').insert({ id, ...inquiry });
    if (error) { console.error('Inquiry could not be stored', error.code); return { ok: false }; }
    if (!trap) await notifyOwner({ subject: 'New Nasia Energy fuel inquiry', text: `Name: ${data.full_name}\nCompany: ${data.company_name}\nEmail: ${data.email}\nPhone: ${data.phone}\nCountry: ${data.country}\nProduct: ${data.product}\nQuantity: ${data.quantity}\n\n${data.message}`, replyTo: data.email }, { apiKey: process.env['LOVABLE_API_KEY'], idempotencyKey: `fuel-inquiry-${id}` });
    return { ok: true };
  });
