"use client";

import Link from "next/link";
import { ArrowUpRight, Gem, MonitorSmartphone, Rocket, ShieldCheck } from "lucide-react";
import { HeroBackdrop } from "@/components/ui/ServiceHero";
import { TiltCard } from "@/components/home/fx";
import { scrollToContact } from "@/components/web-develop/ui";
import { primaryButton } from "@/components/wordpress-development/shapes";
import { FigmaLaptop } from "./Art";

const benefits = [
  { Icon: Gem, label: ["Modern &", "Creative Designs"] },
  { Icon: MonitorSmartphone, label: ["Responsive", "on All Devices"] },
  { Icon: Rocket, label: ["Fast &", "SEO-Friendly"] },
  { Icon: ShieldCheck, label: ["Secure &", "Reliable"] },
];

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#161110] px-5 pb-28 pt-28 text-white sm:px-8 sm:pb-36 lg:pb-44 lg:pt-28">
        <HeroBackdrop />
        <div aria-hidden="true" className="absolute -bottom-36 -left-40 h-96 w-[30rem] rounded-full bg-red-600/80 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 -right-32 h-80 w-[36rem] rounded-full bg-red-600/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-4">
          <div>
            <p className="inline-flex rounded-full border border-red-400/40 bg-red-950/50 px-5 py-2 text-sm font-semibold">UI/UX &amp; Web Design</p>
            <h1 className="mt-6 text-[2.75rem] leading-[1.08] text-white sm:text-7xl lg:text-5xl xl:text-[4.25rem]">
              Website <span className="block text-red-500">Designing</span>
            </h1>
            <p className="mt-6 max-w-[31rem] text-base leading-relaxed text-gray-300 md:text-lg">
              Revamp your online presence with stunning, user-focused website designs. We design, prototype, and craft
              high-performing websites using industry-leading tools like <span className="font-semibold text-red-400">Figma</span>.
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
          <TiltCard max={6} glare={false}><FigmaLaptop /></TiltCard>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[46px] w-full sm:h-[70px] lg:h-[90px]">
          <path d="M0 40 C140 62 300 66 470 50 C700 28 860 30 1040 44 C1200 54 1340 36 1440 4 V91 H0Z" fill="#dc2626" />
          <path d="M0 54 C140 72 300 74 470 59 C700 38 860 40 1040 53 C1200 63 1340 52 1440 26 V91 H0Z" fill="#fff" />
        </svg>
      </section>

      <div className="bg-white px-5 pb-12 pt-6 sm:px-8 lg:pb-14">
        <ul data-motion="row" className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gray-200">
          {benefits.map(({ Icon, label }) => (
            <li key={label[0]} className="flex items-center gap-3 sm:gap-5 lg:justify-center">
              <Icon aria-hidden="true" strokeWidth={1.8} className="h-8 w-8 shrink-0 text-red-600 sm:h-12 sm:w-12" />
              <span className="text-sm font-bold leading-snug text-gray-900 sm:text-lg sm:leading-snug">{label[0]} <br />{label[1]}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
