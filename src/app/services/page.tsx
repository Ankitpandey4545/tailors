import Image from "next/image";
import PageHero from "@/components/page-hero";
import { Reveal } from "@/components/motion";

export const metadata={title:"Our Services"};
const groups=[
 {name:"Women's Wear",items:"Kurti · Blouse · Designer Blouse · Bridal Blouse · Lehenga · Salwar Suit · Anarkali · Gown · Western Dresses",image:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=85"},
 {name:"Men's Wear",items:"Shirt · Pant · Suit · Blazer · Kurta Pajama · Sherwani",image:"https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=85"},
 {name:"Kids' Wear",items:"Occasion Dresses · Party Wear · School Uniforms · Festive Sets",image:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85"},
 {name:"Alterations & Repairs",items:"Resizing · Fitting · Zip Replacement · Lining · Hemming · Restyling",image:"https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85"},
];
export default function Services(){return <><PageHero eyebrow="The atelier collection" title="Tailored to the way you live" text="From everyday refinement to once-in-a-lifetime moments, each garment receives the same exacting attention." image="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1800&q=85"/><section className="section"><div className="grid gap-6 md:grid-cols-2">{groups.map((g,i)=><Reveal key={g.name} delay={i*.06} className="group"><article className="image-hover border border-black/10 bg-[#fbf8f1]"><div className="relative h-[360px] overflow-hidden"><Image src={g.image} alt={g.name} fill className="object-cover"/></div><div className="p-7"><p className="text-[9px] uppercase tracking-[.24em] text-[#9b7d43]">0{i+1} / Tailoring</p><h2 className="mt-2 font-serif text-4xl">{g.name}</h2><p className="mt-4 text-sm leading-7 text-black/55">{g.items}</p></div></article></Reveal>)}</div></section></>}
