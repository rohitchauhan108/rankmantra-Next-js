"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaLayerGroup, FaRocket, FaShieldHalved, FaStar } from "react-icons/fa6";
import { HeroBackdrop } from "@/components/ui/ServiceHero";
import { TiltCard } from "@/components/home/fx";
import { scrollToContact } from "@/components/web-develop/ui";
import { primaryButton } from "@/components/wordpress-development/shapes";
import { WixLaptop } from "./Art";

const benefits = [
  { Icon: FaStar, label: ["Custom", "Wix Designs"] },
  { Icon: FaRocket, label: ["Fast &", "Responsive"] },
  { Icon: FaLayerGroup, label: ["Easy", "Management"] },
  { Icon: FaShieldHalved, label: ["Secure &", "Reliable"] },
];

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#161110] px-5 pb-28 pt-28 text-white sm:px-8 sm:pb-36 lg:pb-44 lg:pt-28">
        <HeroBackdrop />
        <div aria-hidden="true" className="absolute -bottom-36 -left-40 h-96 w-[30rem] rounded-full bg-red-600/80 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 -right-32 h-80 w-[36rem] rounded-full bg-red-600/60 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-4">
          <div>
            <p className="inline-flex rounded-full border border-red-400/40 bg-red-950/50 px-5 py-2 text-sm font-semibold">Wix Website Solutions</p>
            <h1 className="mt-6 text-[2.75rem] leading-[1.08] text-white sm:text-7xl lg:text-5xl xl:text-[4.25rem]">
              Wix <span className="block text-red-500">Development</span>
            </h1>
            <p className="mt-6 max-w-[31rem] text-base leading-relaxed text-gray-300 md:text-lg">
              Professional Wix development services to build stunning, high-performance websites that are modern, easy to
              manage, and tailored to your business.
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
          <TiltCard max={6} glare={false}><WixLaptop /></TiltCard>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[46px] w-full sm:h-[70px] lg:h-[90px]">
          <path d="M0 62 C60 38 110 30 190 32 C320 36 400 58 510 58 C640 58 730 20 860 20 C1010 20 1130 48 1260 48 C1340 48 1400 26 1440 4 V91 H0Z" fill="#fff5f5" />
        </svg>
      </section>

      <div className="bg-gradient-to-b from-[#fff5f5] to-white px-5 pb-12 pt-4 sm:px-8 lg:pb-14">
        <ul data-motion="row" className="mx-auto grid max-w-[82rem] grid-cols-2 gap-x-4 gap-y-8 rounded-[28px] bg-red-50/70 px-4 py-8 sm:px-8 lg:flex lg:justify-between lg:px-16">
          {benefits.map(({ Icon, label }) => (
            <li key={label[1]} className="flex items-center gap-3 sm:gap-6">
              <Icon aria-hidden="true" className="h-8 w-8 shrink-0 text-red-600 drop-shadow-[0_6px_8px_rgba(220,38,38,0.35)] sm:h-11 sm:w-11" />
              <span className="text-sm font-bold leading-snug text-gray-900 sm:text-lg sm:leading-snug">{label[0]} <br />{label[1]}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
