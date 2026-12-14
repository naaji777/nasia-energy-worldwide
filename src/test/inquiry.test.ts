import { describe,it,expect } from 'vitest';
import { inquirySchema } from '@/lib/inquiry-schema';
const valid={full_name:'Alex Test',company_name:'Test Company',email:'alex@example.com',phone:'+254794285833',country:'Kenya',product:'PMS',quantity:'10,000 litres',message:'Fuel inquiry'};
describe('Fuel inquiries',()=>{
 it('accepts the requested PMS petrol product',()=>expect(inquirySchema.parse(valid).product).toBe('PMS'));
 it('accepts the requested AGO diesel product',()=>expect(inquirySchema.parse({...valid,product:'AGO'}).product).toBe('AGO'));
 it('rejects products outside the supplied product list',()=>expect(inquirySchema.safeParse({...valid,product:'Kerosene'}).success).toBe(false));
 it('requires a valid contact email',()=>expect(inquirySchema.safeParse({...valid,email:'invalid'}).success).toBe(false));
 it('requires an estimated quantity',()=>expect(inquirySchema.safeParse({...valid,quantity:''}).success).toBe(false));
});
