"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaCartShopping, FaGaugeHigh, FaHeadset, FaLayerGroup } from "react-icons/fa6";
import { SiShopify } from "react-icons/si";
import { HeroBackdrop } from "@/components/ui/ServiceHero";
import { scrollToContact } from "@/components/web-develop/ui";
import { primaryButton } from "@/components/wordpress-development/shapes";
import { ShopperPhones } from "./Art";

const benefits = [
  { Icon: FaCartShopping, label: ["Custom", "Store Development"] },
  { Icon: FaLayerGroup, label: ["Scalable &", "Secure Solutions"] },
  { Icon: FaGaugeHigh, label: ["High", "Performance"] },
  { Icon: FaHeadset, label: ["Ongoing", "Support & Updates"] },
];

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#161110] px-5 pt-28 text-white sm:px-8">
        <HeroBackdrop />
        <div aria-hidden="true" className="absolute -bottom-40 -left-40 h-[26rem] w-[34rem] rounded-full bg-red-700/60 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 -right-40 h-[28rem] w-[38rem] rounded-full bg-[#7a1414] blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10">
          <div className="lg:self-center lg:pb-28">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-red-400/40 bg-red-950/50 px-5 py-2 text-sm font-semibold">
              <SiShopify size={18} aria-hidden="true" className="text-[#95bf47]" /> Shopify Experts
            </p>
            <h1 className="mt-6 text-[2.75rem] leading-[1.08] text-white sm:text-7xl lg:text-5xl xl:text-[4.25rem]">
              Shopify <span className="block text-red-500">Development</span>
            </h1>
            <p className="mt-6 max-w-[31rem] text-base leading-relaxed text-gray-300 md:text-lg">
              Transform your business with our custom Shopify development services. We build scalable, secure, and
              high-performance Shopify stores that drive sales and growth.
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
          <div className="lg:pb-12"><ShopperPhones /></div>
        </div>
        <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[46px] w-full sm:h-[70px] lg:h-[90px]">
          <path d="M0 34 C90 16 180 10 290 22 C380 32 470 50 560 66 V91 H0Z M1020 91 C1200 76 1330 40 1440 8 V91Z" fill="#dc2626" />
          <path d="M0 62 C70 34 150 26 240 30 C380 36 470 62 590 60 C700 58 740 30 860 34 C1000 38 1080 70 1210 66 C1310 62 1390 48 1440 34 V91 H0Z" fill="#fff" />
        </svg>
      </section>

      <div className="bg-white px-5 pb-12 pt-8 sm:px-8 lg:pb-14">
        <ul data-motion="benefits" className="mx-auto grid max-w-[82rem] grid-cols-2 gap-x-4 gap-y-8 lg:flex lg:justify-between lg:px-6">
          {benefits.map(({ Icon, label }) => (
            <li key={label[0]} className="flex items-center gap-3 sm:gap-5">
              <Icon aria-hidden="true" className="h-8 w-8 shrink-0 text-red-600 sm:h-12 sm:w-12" />
              <span className="text-sm font-bold leading-snug text-gray-900 sm:text-lg sm:leading-snug lg:text-base xl:text-lg xl:leading-snug">{label[0]} <br />{label[1]}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
