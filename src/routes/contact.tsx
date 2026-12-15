import { createFileRoute } from '@tanstack/react-router';
import { Contact, PageHeading, Why, CallToAction } from '@/components/sections';
export const Route = createFileRoute('/contact')({ head:()=>({meta:[{title:'Contact Us | Nasia Energy Limited'},{name:'description',content:'Contact Nasia Energy Limited for fuel supply inquiries. Call +254 794 285833 or request PMS petrol and AGO diesel.'},{property:'og:title',content:'Contact Us | Nasia Energy Limited'},{property:'og:description',content:'Contact Nasia Energy Limited for fuel supply inquiries. Call +254 794 285833 or request PMS petrol and AGO diesel.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}), component:Page });
function Page(){return <><PageHeading index={5}/><Contact/></>}
