"use client";

/* The About page's hero look, shared by the service pages:
   near-black ground, fine white grid, red and taupe glows, and a layered 3D photo. */

import Image from "next/image";
import { Reveal, TiltCard } from "@/components/home/fx";

/* Background only. Put it first inside a `relative overflow-hidden bg-[#161110]` section. */
export function HeroBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div aria-hidden="true" className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-red-600/30 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#7A6960]/40 blur-3xl" />
    </>
  );
}

const scrollToContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

/* `children` is the heading; wrap the words to pick out in <span>. `long` is for headings over a few words. */
export default function ServiceHero({ badge, children, lead, image, alt, long = false }) {
  return (
    <section className="relative overflow-hidden bg-[#161110] px-6 pb-20 pt-32 lg:flex lg:min-h-[90vh] lg:items-center lg:pb-28 lg:pt-36">
      <HeroBackdrop />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">
        <Reveal className="text-center lg:text-left">
          {badge && (
            <span className="mb-6 inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white">
              {badge}
            </span>
          )}
          <h1
            className={`font-bold leading-[1.08] tracking-tight text-white [&>span]:text-red-500 ${
              long ? "text-4xl sm:text-5xl" : "text-[2.6rem] sm:text-6xl xl:text-7xl"
            }`}
          >
            {children}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg lg:mx-0">{lead}</p>
          <button
            type="button"
            suppressHydrationWarning
            onClick={scrollToContact}
            className="mt-9 rounded-full bg-gradient-to-r from-red-500 to-red-700 px-8 py-4 font-bold text-white shadow-[0_6px_0_#7f1d1d] transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            SCHEDULE A CALL
          </button>
        </Reveal>

        <Reveal delay={0.15} className="relative mx-auto w-full max-w-lg">
          <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-5 rounded-[36px] bg-gradient-to-br from-red-600 to-red-800" />
          <div aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[36px] border-2 border-white/20" />
          <TiltCard max={8} className="rounded-[36px]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[36px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <Image src={image} alt={alt} fill priority sizes="(min-width: 1024px) 512px, 90vw" className="object-cover" />
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
