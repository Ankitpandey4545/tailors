import Link from "next/link";
import Image from "next/image";
import { Camera, Users, MapPin, Phone, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#171711] text-[#eee9df]">
      <div className="mx-auto grid max-w-[1380px] gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="relative h-14 w-14 shrink-0 rounded-full bg-[#f7f3ea] p-1">
              <Image src="/ms-tailors-logo.svg" alt="M.S Tailors" fill className="object-contain" />
            </div>
            <div className="font-serif text-2xl tracking-[0.12em]">M.S TAILORS</div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-7 text-white/55">Specialized in suits, sherwani, indo-western, safari, jawaharcut, pants, shirts and designer wear.</p>
          <div className="mt-7 flex gap-3">
            <a className="social" href="#" aria-label="Photography"><Camera size={17}/></a>
            <a className="social" href="#" aria-label="Community"><Users size={17}/></a>
          </div>
        </div>
        <div><h3 className="footer-title">Explore</h3><div className="mt-5 flex flex-col gap-3 text-sm text-white/65"><Link href="/about">Our Story</Link><Link href="/services">Services</Link><Link href="/pricing">Pricing</Link><Link href="/gallery">Our Work</Link></div></div>
        <div><h3 className="footer-title">Visit Us</h3><div className="mt-5 space-y-4 text-sm text-white/65"><p className="flex gap-3"><MapPin className="shrink-0 text-[#c3a66a]" size={17}/>220/11, Main Road, Parash Khana, Delhi 110006</p><p className="flex gap-3"><Phone className="shrink-0 text-[#c3a66a]" size={17}/>+91 98110 18789<br/>+91 95823 08484</p></div></div>
        <div><h3 className="footer-title">Opening Hours</h3><div className="mt-5 space-y-3 text-sm text-white/65"><p className="flex justify-between gap-4"><span>Mon – Sat</span><span>10:00 – 20:00</span></p><p className="flex justify-between gap-4"><span>Sunday</span><span>11:00 – 17:00</span></p><p className="mt-5 flex items-center gap-2 text-[#c3a66a]"><Clock size={16}/> Doorstep service available</p></div></div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-[11px] uppercase tracking-[0.16em] text-white/35">© 2026 M.S Tailors. Crafted with care.</div>
    </footer>
  );
}
