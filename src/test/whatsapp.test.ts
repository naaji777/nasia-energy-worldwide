import { describe, it, expect } from 'vitest';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '@/lib/whatsapp';

const labels = ['Full name', 'Company name', 'Email address', 'Phone number', 'Country', 'Product required', 'Estimated quantity', 'Message'];
const productTypes = ['PMS / Petrol', 'AGO / Diesel'];
const values = {
  full_name: 'Alex Test',
  company_name: 'Test Company',
  email: 'alex@example.com',
  phone: '+254794285833',
  country: 'Kenya',
  product: 'PMS',
  quantity: '10,000 litres',
  message: 'Fuel inquiry',
};

function messageOf(url: string) {
  return new URL(url).searchParams.get('text') ?? '';
}

describe('WhatsApp enquiry link', () => {
  it('points at the business WhatsApp number', () => {
    expect(buildWhatsAppUrl(values, labels, productTypes).startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`)).toBe(true);
  });

  it('carries the entered name, email, phone and message', () => {
    const text = messageOf(buildWhatsAppUrl(values, labels, productTypes));
    expect(text).toContain('Full name: Alex Test');
    expect(text).toContain('Email address: alex@example.com');
    expect(text).toContain('Phone number: +254794285833');
    expect(text).toContain('Message: Fuel inquiry');
  });

  it('names the selected product', () => {
    expect(messageOf(buildWhatsAppUrl({ ...values, product: 'AGO' }, labels, productTypes))).toContain('Product required: AGO / Diesel');
  });

  it('leaves out an empty message line', () => {
    expect(messageOf(buildWhatsAppUrl({ ...values, message: '' }, labels, productTypes))).not.toContain('Message:');
  });
});
