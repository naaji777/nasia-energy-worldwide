import { createFileRoute } from '@tanstack/react-router';
import { Markets, PageHeading, Why, CallToAction } from '@/components/sections';
export const Route = createFileRoute('/markets')({ head:()=>({meta:[{title:'Regional Markets | Nasia Energy Limited'},{name:'description',content:'Fuel supply from Eldoret and Nairobi to Kenya, the Democratic Republic of Congo and South Sudan.'},{property:'og:title',content:'Regional Markets | Nasia Energy Limited'},{property:'og:description',content:'Fuel supply from Eldoret and Nairobi to Kenya, the Democratic Republic of Congo and South Sudan.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}), component:Page });
function Page(){return <><PageHeading index={3}/><Markets/><CallToAction/></>}
