"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, CalendarDays } from "lucide-react";
import { useState } from "react";

const links = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"],
  ["Pricing", "/pricing"], ["Gallery", "/gallery"], ["Contact", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#f7f3ea]/95 text-[#191713] backdrop-blur-md">
      <div className="mx-auto flex h-[82px] max-w-[1380px] items-center justify-between px-5 lg:px-10">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
            <Image src="/ms-tailors-logo.svg" alt="M.S Tailors" fill priority className="object-contain" />
          </div>
          <div>
            <div className="font-serif text-[21px] leading-none tracking-[0.12em]">M.S TAILORS</div>
            <div className="mt-1 text-[8px] uppercase tracking-[0.38em] text-[#8b7a58]">Fit with finesse</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className={`nav-link ${pathname === href ? "active" : ""}`}>{label}</Link>
          ))}
        </nav>
        <Link href="/appointment" className="hidden items-center gap-2 bg-[#191713] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#b89b5e] lg:flex">
          <CalendarDays size={15} /> Book appointment
        </Link>
        <button className="grid h-11 w-11 place-items-center lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-black/10 bg-[#f7f3ea] px-5 py-6 lg:hidden">
          <nav className="flex flex-col">
            {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="border-b border-black/8 py-4 font-serif text-2xl">{label}</Link>)}
            <Link href="/appointment" onClick={() => setOpen(false)} className="mt-5 flex items-center justify-center gap-2 bg-[#191713] py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white"><CalendarDays size={15}/> Book appointment</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
