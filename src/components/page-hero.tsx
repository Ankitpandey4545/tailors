import Link from "next/link";

export default function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text?: string; image: string }) {
  return (
    <section className="relative mt-[82px] min-h-[390px] overflow-hidden bg-[#171711] text-white">
      <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{backgroundImage:`url('${image}')`}} />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />
      <div className="relative mx-auto flex min-h-[390px] max-w-[1380px] items-end px-5 pb-14 lg:px-10">
        <div>
          <p className="eyebrow text-[#d4bc88]">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] md:text-7xl">{title}</h1>
          {text && <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 md:text-base">{text}</p>}
        </div>
      </div>
    </section>
  );
}
