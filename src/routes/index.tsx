import { createFileRoute } from '@tanstack/react-router';
import { Hero, About, Products, Markets, Stations, Why, CallToAction, Contact } from '@/components/sections';
export const Route = createFileRoute('/')({
 head:()=>({meta:[{title:'Nasia Energy Limited | Driven by Excellence'},{name:'description',content:'Your partner in PMS petrol and AGO diesel supply across Kenya, DRC and South Sudan. Nasia Energy Limited, Eldoret and Nairobi.'},{property:'og:title',content:'Nasia Energy Limited | Petroleum Supply'},{property:'og:description',content:'Connecting businesses with petroleum supply across Kenya and regional markets.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Home,
});
function Home(){return <><Hero/><About/><Products/><Markets/><Stations/><Why/><CallToAction/><Contact/></>}
