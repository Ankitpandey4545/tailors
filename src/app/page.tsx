import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Check, Gem, Scissors, Sparkles } from "lucide-react";
import { Reveal, FadeImage } from "@/components/motion";

const services=[
 {title:"Women's Wear",text:"Elegant silhouettes, careful fitting and a flawless finish.",image:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=85"},
 {title:"Men's Tailoring",text:"Modern proportions, precise cuts and comfortable everyday wear.",image:"https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=85"},
 {title:"Occasion Wear",text:"One-of-a-kind garments designed around your celebration and style.",image:"https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85"},
];

const specialized=[
 "Suit",
 "Sherwani",
 "Indo-Western",
 "Safari",
 "Jawaharcut",
 "Pant & Shirt",
 "Kurta Pajama",
 "Pathani Suit",
 "Designer Wear",
];

export default function Home(){
 return <>
  <section className="relative mt-[82px] h-[calc(100svh-82px)] min-h-[650px] overflow-hidden bg-[#171711] text-white">
   <FadeImage className="absolute inset-0"><Image src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1800&q=90" alt="Natural tailoring and sewing craft" fill priority className="object-cover opacity-70"/></FadeImage>
   <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-black/10"/><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(184,155,94,.10)_1px,transparent_1px)] bg-[size:25%_100%]"/>
   <div className="relative mx-auto flex h-full max-w-[1380px] items-center px-5 lg:px-10"><Reveal className="max-w-[720px]"><p className="eyebrow flex items-center gap-3 text-[#d4bc88]"><span className="h-px w-10 bg-[#d4bc88]"/> Bespoke since 1998</p><h1 className="mt-6 font-serif text-[56px] leading-[0.92] md:text-[86px] lg:text-[108px]">Cut for your<br/><em className="font-normal text-[#d9c79f]">individuality.</em></h1><p className="mt-7 max-w-lg text-sm leading-7 text-white/75 md:text-base">A private tailoring experience where fabric, proportion and detail come together with uncommon precision.</p><div className="mt-9 flex flex-wrap gap-3"><Link href="/appointment" className="btn-gold">Book an appointment <ArrowRight size={16}/></Link><Link href="/gallery" className="border border-white/35 px-6 py-4 text-[11px] font-bold uppercase tracking-[.16em] transition hover:border-[#d4bc88] hover:text-[#d4bc88]">Explore our work</Link></div></Reveal></div>
   <div className="absolute bottom-0 right-0 hidden border-l border-t border-white/15 bg-black/20 px-10 py-6 backdrop-blur md:flex"><div><div className="font-serif text-3xl">28</div><div className="mt-1 text-[9px] uppercase tracking-[.25em] text-white/55">Years of craft</div></div><div className="ml-10 border-l border-white/15 pl-10"><div className="font-serif text-3xl">12k+</div><div className="mt-1 text-[9px] uppercase tracking-[.25em] text-white/55">Garments created</div></div></div>
  </section>

  <section className="section"><Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow text-[#9b7d43]">The atelier edit</p><h2 className="mt-3 font-serif text-5xl md:text-6xl">Made for every occasion</h2></div><Link href="/services" className="group flex items-center gap-3 text-xs font-bold uppercase tracking-[.17em]">View all services <span className="grid h-9 w-9 place-items-center rounded-full border border-black/20 transition group-hover:bg-[#191713] group-hover:text-white"><ArrowRight size={14}/></span></Link></Reveal><div className="mt-10 grid gap-5 md:grid-cols-3">{services.map((s,i)=><Reveal key={s.title} delay={i*.08}><Link href="/services" className="image-hover group block"><div className="relative h-[430px] overflow-hidden"><Image src={s.image} alt={s.title} fill className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"/><div className="absolute bottom-0 p-7 text-white"><p className="text-[9px] uppercase tracking-[.25em] text-[#d4bc88]">0{i+1} / Atelier</p><h3 className="mt-2 font-serif text-3xl">{s.title}</h3><p className="mt-2 max-w-xs text-sm text-white/65">{s.text}</p></div></div></Link></Reveal>)}</div></section>

  <section className="bg-[#1a1914] text-white"><div className="section grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]"><Reveal><div className="relative h-[620px]"><Image src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1100&q=85" alt="Traditional tailoring craft" fill className="object-cover"/><div className="absolute -bottom-5 -right-5 hidden h-36 w-36 place-items-center border border-[#d4bc88]/50 bg-[#1a1914] md:grid"><Scissors className="text-[#d4bc88]" size={34}/></div></div></Reveal><Reveal className="lg:pl-10"><p className="eyebrow text-[#d4bc88]">Why M.S Tailors</p><h2 className="mt-4 font-serif text-5xl leading-[1] md:text-7xl">Luxury is in<br/>the <em>details.</em></h2><p className="mt-7 max-w-lg text-sm leading-7 text-white/60">We believe the best clothes feel inevitable—never forced. Every measurement, cut and finishing choice is considered around you.</p><div className="mt-9 grid gap-7 sm:grid-cols-2">{[[Gem,"Exceptional fabrics","Hand-selected cloths chosen for drape, comfort and longevity."],[Award,"Master craftsmanship","Decades of technique, finished one garment at a time."],[Sparkles,"Personal consultation","A private, unhurried fitting experience."],[Check,"Perfect finishing","Multiple fittings and meticulous final inspection."]].map(([Icon,title,text])=>{const I=Icon as typeof Gem;return <div key={title as string} className="border-t border-white/12 pt-5"><I size={20} className="text-[#d4bc88]"/><h3 className="mt-4 font-serif text-xl">{title as string}</h3><p className="mt-2 text-xs leading-6 text-white/50">{text as string}</p></div>})}</div></Reveal></div></section>

  <section className="section"><Reveal className="text-center"><p className="eyebrow text-[#9b7d43]">Selected work</p><h2 className="mt-3 font-serif text-5xl md:text-6xl">The Atelier Journal</h2></Reveal><div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">{["photo-1523381210434-271e8be1f52b","photo-1556905055-8f358a7a47b2","photo-1551488831-00ddcb6c6bd3","photo-1490481651871-ab68de25d43d","photo-1525507119028-ed4c629a60a3","photo-1441986300917-64674bd600d8","photo-1453486030486-0a5ffcd82cd9","photo-1566150905458-1bf1fc113f0d"].map((id,i)=><Reveal key={id} delay={(i%4)*.06} className={i===0||i===5?"row-span-2":""}><div className="image-hover relative h-full min-h-[220px] overflow-hidden md:min-h-[260px]"><Image src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`} alt="Atelier garment" fill className="object-cover"/></div></Reveal>)}</div><div className="mt-9 text-center"><Link href="/gallery" className="btn-dark">View complete gallery <ArrowRight size={15}/></Link></div></section>

  <section className="bg-[#ede6da]"><div className="section grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><Reveal><p className="eyebrow text-[#9b7d43]">Client notes</p><h2 className="mt-3 font-serif text-5xl">Fitted to<br/>perfection.</h2></Reveal><Reveal className="grid gap-5 md:grid-cols-2"><blockquote className="border border-black/10 bg-[#f8f5ee] p-8"><div className="text-[#b89b5e]">★★★★★</div><p className="mt-5 font-serif text-2xl leading-8">“The most beautiful sherwani I have ever worn. Every fitting felt considered, and the final result was effortless.”</p><footer className="mt-6 text-[10px] font-bold uppercase tracking-[.18em]">— Arjun Mehta</footer></blockquote><blockquote className="border border-black/10 bg-[#f8f5ee] p-8"><div className="text-[#b89b5e]">★★★★★</div><p className="mt-5 font-serif text-2xl leading-8">“They understood exactly what I imagined for my trousseau. Impeccable finishing and deeply personal service.”</p><footer className="mt-6 text-[10px] font-bold uppercase tracking-[.18em]">— Mira Kapoor</footer></blockquote></Reveal></div></section>

  <section className="bg-[#191713] text-white">
   <div className="section grid gap-10 lg:grid-cols-[.55fr_1.45fr] lg:items-center">
    <Reveal>
     <p className="eyebrow text-[#d4bc88]">Specialized in</p>
     <h2 className="mt-3 font-serif text-5xl leading-[1] md:text-6xl">Perfect fit.<br/><em className="font-normal text-[#d9c79f]">Fine finish.</em></h2>
     <p className="mt-6 max-w-md text-sm leading-7 text-white/60">We create traditional, contemporary and designer garments with careful fitting and doorstep service.</p>
    </Reveal>
    <Reveal>
     <div className="grid grid-cols-2 border-l border-t border-white/12 sm:grid-cols-3">
      {specialized.map((item,i)=><div key={item} className="min-h-32 border-b border-r border-white/12 px-5 py-6 md:px-7"><span className="text-[9px] font-bold tracking-[.20em] text-[#d4bc88]">{String(i+1).padStart(2,"0")}</span><h3 className="mt-5 font-serif text-xl md:text-2xl">{item}</h3></div>)}
     </div>
    </Reveal>
   </div>
  </section>

  <section className="section"><div className="grid items-center gap-10 rounded-sm bg-[#191713] px-7 py-12 text-white md:px-12 lg:grid-cols-[1fr_auto]"><Reveal><p className="eyebrow text-[#d4bc88]">Begin your fitting</p><h2 className="mt-3 font-serif text-4xl md:text-5xl">Something exceptional awaits.</h2></Reveal><Link href="/appointment" className="btn-gold">Book an appointment <ArrowRight size={16}/></Link></div></section>
 </>
}
