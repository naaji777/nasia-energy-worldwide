import { createFileRoute } from '@tanstack/react-router';
import { About, PageHeading, Why, CallToAction } from '@/components/sections';
export const Route = createFileRoute('/about')({ head:()=>({meta:[{title:'About Us | Nasia Energy Limited'},{name:'description',content:'Discover Nasia Energy Limited, established in 2025 in Kenya. Our history, mission, vision and values.'},{property:'og:title',content:'About Us | Nasia Energy Limited'},{property:'og:description',content:'Discover Nasia Energy Limited, established in 2025 in Kenya. Our history, mission, vision and values.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}), component:Page });
function Page(){return <><PageHeading index={1}/><About expanded/><Why/><CallToAction/></>}
