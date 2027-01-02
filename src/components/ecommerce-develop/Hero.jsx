"use client";

import Link from "next/link";
import { ArrowUpRight, ChartNoAxesCombined, ShieldCheck, ShoppingBag, ShoppingCart, Star } from "lucide-react";
import { HeroBackdrop } from "@/components/ui/ServiceHero";
import { TiltCard } from "@/components/home/fx";
import { scrollToContact } from "@/components/web-develop/ui";
import { primaryButton } from "@/components/wordpress-development/shapes";
import { StoreLaptop } from "./Art";

const stats = [
  { Icon: ShoppingBag, value: "500+", label: "E-commerce Projects" },
  { Icon: Star, value: "4.8/5", label: "Client Rating" },
  { Icon: ChartNoAxesCombined, value: "3X", label: "Average Sales Growth" },
  { Icon: ShieldCheck, value: "100%", label: "Secure & Reliable" },
];

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#161110] px-5 pb-28 pt-28 text-white sm:px-8 sm:pb-36 lg:pb-44 lg:pt-28">
        <HeroBackdrop />
        <div aria-hidden="true" className="absolute -bottom-36 -left-40 h-96 w-[30rem] rounded-full bg-red-600/80 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 right-0 h-80 w-[40rem] rounded-full bg-red-700/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-4">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-red-400/40 bg-red-950/50 px-5 py-2 text-sm font-semibold">
              <ShoppingCart size={17} aria-hidden="true" className="text-red-400" /> E-commerce Solutions
            </p>
            <h1 className="mt-6 text-[2.75rem] leading-[1.08] text-white sm:text-7xl lg:text-5xl xl:text-[4.25rem]">
              E-commerce <span className="block text-red-500">Development</span>
            </h1>
            <p className="mt-6 max-w-[29rem] text-base leading-relaxed text-gray-300 md:text-lg">
              RankMantra crafts powerful, secure, and scalable <span className="whitespace-nowrap">e-commerce</span> websites that help businesses sell online, grow
              faster, and deliver a seamless shopping experience.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button type="button" onClick={scrollToContact} className={`${primaryButton} focus-visible:outline-white`}>
                Schedule a Call <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <Link
                href="/our-work/web-development/"
                className="rounded-full border border-white/40 px-6 py-3.5 font-bold transition-colors hover:bg-white hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-7"
              >
                View Our Work
              </Link>
            </div>
          </div>
          <TiltCard max={6} glare={false}><StoreLaptop /></TiltCard>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1440 150" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[70px] w-full sm:h-[110px] lg:h-[150px]">
          <path d="M0 126 C100 100 170 52 300 62 C410 70 470 100 560 122 L600 151 H0Z" fill="#fca5a5" opacity="0.55" />
          <path d="M0 138 C90 124 150 78 260 79 C360 80 400 100 500 98 C620 96 680 38 790 40 C900 42 980 108 1110 108 C1240 108 1340 50 1440 4 V151 H0Z" fill="#fff5f5" />
        </svg>
      </section>

      <div className="bg-gradient-to-b from-[#fff5f5] to-white px-5 pb-12 pt-6 sm:px-8 lg:pb-16">
        <ul data-motion="row" className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-8 lg:flex lg:justify-between lg:px-4">
          {stats.map(({ Icon, value, label }) => (
            <li key={value} className="flex items-center gap-3 sm:gap-5">
              <Icon size={54} strokeWidth={1.8} aria-hidden="true" className="h-9 w-9 shrink-0 text-red-600 sm:h-[54px] sm:w-[54px]" />
              <span className="leading-snug">
                <span className="block text-xl font-bold text-gray-900 sm:text-3xl">{value}</span>
                <span className="text-xs font-semibold text-gray-700 sm:text-base">{label}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
