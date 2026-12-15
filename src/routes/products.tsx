import { createFileRoute } from '@tanstack/react-router';
import { Products, PageHeading, Why, CallToAction } from '@/components/sections';
export const Route = createFileRoute('/products')({ head:()=>({meta:[{title:'Petroleum Products | Nasia Energy Limited'},{name:'description',content:'PMS petrol and AGO diesel supply for businesses across Kenya, DRC and South Sudan.'},{property:'og:title',content:'Petroleum Products | Nasia Energy Limited'},{property:'og:description',content:'PMS petrol and AGO diesel supply for businesses across Kenya, DRC and South Sudan.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}), component:Page });
function Page(){return <><PageHeading index={2}/><Products/><CallToAction/></>}
