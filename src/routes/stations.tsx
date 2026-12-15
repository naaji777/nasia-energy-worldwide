import { createFileRoute } from '@tanstack/react-router';
import { Stations, PageHeading, Why, CallToAction } from '@/components/sections';
export const Route = createFileRoute('/stations')({ head:()=>({meta:[{title:'Petrol Stations | Nasia Energy Limited'},{name:'description',content:'Banana Oil in Kisangani and Bunia, and Glodi Oil in Kisangani, Democratic Republic of Congo.'},{property:'og:title',content:'Petrol Stations | Nasia Energy Limited'},{property:'og:description',content:'Banana Oil in Kisangani and Bunia, and Glodi Oil in Kisangani, Democratic Republic of Congo.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}), component:Page });
function Page(){return <><PageHeading index={4}/><Stations/><CallToAction/></>}
