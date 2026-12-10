import PageHero from "@/components/page-hero";
import { Reveal } from "@/components/motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
export const metadata={title:"Pricing"};
const pricing=[
 {category:"Women's Wear",items:[["Kurti / Top","₹850"],["Blouse / Designer Blouse","₹1,200"],["Anarkali / Salwar Suit","₹1,800"],["Gown / Western Dress","₹2,500"]]},
 {category:"Men's Wear",items:[["Shirt","₹850"],["Trousers / Pant","₹1,100"],["Suit / Blazer","₹3,500"],["Kurta / Sherwani","₹2,500"]]},
 {category:"Kids & Alterations",items:[["Kids Dress","₹700"],["School Uniform Set","₹650"],["Resizing / Repairs","₹400"],["Zip Replacement","₹250"]]},
];
export default function Pricing(){return <><PageHero eyebrow="Transparent beginnings" title="The value of lasting craft" text="Starting prices vary according to fabric, detailing and garment complexity." image="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1800&q=85"/><section className="section"><div className="grid gap-5 lg:grid-cols-3">{pricing.map((p,i)=><Reveal key={p.category} delay={i*.08}><article className={`h-full border p-7 md:p-8 ${i===1?"border-[#191713] bg-[#191713] text-white":"border-black/10 bg-[#fbf9f4]"}`}><p className={`text-[9px] font-bold uppercase tracking-[.24em] ${i===1?"text-[#d4bc88]":"text-[#9b7d43]"}`}>Starting at</p><h2 className="mt-3 font-serif text-4xl">{p.category}</h2><div className="mt-8">{p.items.map(([n,v])=><div key={n} className="flex items-end justify-between gap-4 border-t border-current/10 py-5"><span className={`text-sm ${i===1?"text-white/65":"text-black/60"}`}>{n}</span><strong className="font-serif text-xl">{v}</strong></div>)}</div></article></Reveal>)}</div><p className="mt-8 border-l-2 border-[#b89b5e] pl-5 text-xs leading-6 text-black/50">* Prices shown are indicative starting charges. Final estimates depend on fabric, embellishment, fitting requirements and design complexity. Bridal and couture pieces are quoted after consultation.</p><div className="mt-10 text-center"><Link href="/appointment" className="btn-dark">Request a custom quote <ArrowRight size={15}/></Link></div></section></>}
