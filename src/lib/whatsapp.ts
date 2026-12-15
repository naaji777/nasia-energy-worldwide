export const WHATSAPP_NUMBER = '254794285833';

export type InquiryValues = {
  full_name: string;
  company_name: string;
  email: string;
  phone: string;
  country: string;
  product: string;
  quantity: string;
  message: string;
};

export function buildWhatsAppUrl(values: InquiryValues, labels: string[], productTypes: string[]) {
  const product = productTypes[values.product === 'AGO' ? 1 : 0] ?? values.product;
  const lines = [
    `${labels[0]}: ${values.full_name}`,
    `${labels[1]}: ${values.company_name}`,
    `${labels[2]}: ${values.email}`,
    `${labels[3]}: ${values.phone}`,
    `${labels[4]}: ${values.country}`,
    `${labels[5]}: ${product}`,
    `${labels[6]}: ${values.quantity}`,
  ];
  if (values.message) lines.push(`${labels[7]}: ${values.message}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
