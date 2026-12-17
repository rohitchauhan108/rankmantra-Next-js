"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Headphones,
  ShieldCheck,
  Star,
  TrendingUp,
} from "lucide-react";

const trustItems = [
  { icon: ShieldCheck, title: "Trusted by", detail: "100+ Brands" },
  { icon: TrendingUp, title: "Proven Results", detail: "in Digital Growth" },
  { icon: Headphones, title: "Dedicated Support", detail: "Always" },
  { icon: Star, title: "4.8/5 Client", detail: "Satisfaction" },
];

export default function Hero() {
  return (
    <div className="home-hero relative isolate flex min-h-[760px] w-full items-center overflow-hidden bg-[radial-gradient(circle_at_72%_12%,rgba(191,219,254,0.8),transparent_29%),radial-gradient(circle_at_49%_8%,rgba(251,207,232,0.7),transparent_34%),linear-gradient(115deg,#fff8fc_0%,#fff_50%,#edf4ff_100%)] pt-20 sm:min-h-[820px] lg:min-h-screen">
      <div aria-hidden="true" className="absolute -left-40 top-[8%] h-[500px] w-[500px] rounded-full border-[40px] border-pink-100/40" />
      <div aria-hidden="true" className="absolute right-[32%] top-[-22%] h-[540px] w-[540px] rounded-full bg-pink-200/20 blur-2xl" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-2 px-5 pb-28 pt-9 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-0 lg:px-10 lg:pb-32 lg:pt-12">
        <div className="relative z-20 max-w-[700px]">
          <div className="mb-5 inline-flex items-center gap-3 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold text-zinc-800 shadow-sm ring-1 ring-red-100 backdrop-blur sm:text-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-50 text-red-600">
              <TrendingUp className="h-4 w-4" />
            </span>
            Grow Your Business Online
          </div>

          <h1 className="max-w-[740px] !text-zinc-950 text-[clamp(2.75rem,5.3vw,4.55rem)] font-extrabold leading-[0.99] tracking-[-0.055em]">
            Digital Marketing
            <br />
            <span className="!text-red-600">Agency</span> in Dehradun
          </h1>
          <p className="relative mt-4 w-fit max-w-full pb-2 text-[clamp(1.55rem,3.05vw,2.7rem)] font-bold leading-[1.12] tracking-[-0.045em] text-zinc-950">
            That Turns Clicks Into Customers
            <svg
              aria-hidden="true"
              viewBox="0 0 360 15"
              className="absolute -bottom-1 left-0 h-3 w-full"
              preserveAspectRatio="none"
            >
              <path d="M4 10C98 2 210 4 356 8" fill="none" stroke="#ed1c24" strokeLinecap="round" strokeWidth="5" />
            </svg>
          </p>

          <p className="mt-6 max-w-[580px] text-sm leading-6 text-zinc-700 sm:text-base sm:leading-7">
            SEO, PPC, social media and web development, built around one goal:
            more qualified leads for your business. Trusted by brands in
            Dehradun, across India and overseas.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-red-600 px-7 text-sm font-bold text-white shadow-[0_12px_26px_rgba(220,38,38,0.3)] transition hover:-translate-y-0.5 hover:bg-red-700 sm:px-8"
            >
              Get a Free Audit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/services"
              className="inline-flex min-h-[52px] items-center gap-3 rounded-full border border-zinc-900 px-7 text-sm font-bold text-zinc-900 transition hover:bg-zinc-900 hover:text-white sm:px-8"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-white">
                <span className="ml-0.5 h-0 w-0 border-y-[4px] border-l-[6px] border-y-transparent border-l-white" />
              </span>
              Explore Services
            </a>
          </div>

          <div className="mt-9 grid max-w-[900px] grid-cols-2 gap-y-3 rounded-[26px] bg-white/85 px-4 py-4 shadow-[0_16px_45px_rgba(85,59,96,0.12)] ring-1 ring-white/90 backdrop-blur sm:grid-cols-4 sm:px-5 lg:mt-12 lg:rounded-full lg:py-4">
            {trustItems.map(({ icon: Icon, title, detail }, index) => (
              <div
                key={title}
                className={`flex items-center gap-2.5 px-2 sm:px-3 ${
                  index > 0 ? "sm:border-l sm:border-zinc-300" : ""
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className={`h-7 w-7 shrink-0 ${
                    index === 3 ? "fill-amber-400 text-amber-400" : "text-red-600"
                  }`}
                  strokeWidth={index === 3 ? 1.5 : 2.5}
                />
                <span className="text-[10px] font-semibold leading-tight text-zinc-800 sm:text-xs">
                  {title}
                  <br />
                  <span className="font-bold">{detail}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 -mx-3 -mt-1 sm:mx-0 lg:-ml-8 lg:mt-0">
          <div className="relative mx-auto aspect-[1.24] w-full max-w-[650px]">
            <Image
              src="/hero-section.webp"
              alt="Digital marketing growth dashboard"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-contain"
            />
          </div>
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1600 180"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 z-0 h-[82px] w-full sm:h-[110px] lg:h-[145px]"
      >
        <path
          d="M0 32C190 142 359 156 565 132c260-31 436-107 680-95 139 7 241 44 355 24v119H0Z"
          fill="#ed1c24"
        />
        <path
          d="M0 53C190 160 359 171 565 147c260-31 436-107 680-95 139 7 241 44 355 24v104H0Z"
          fill="#510818"
        />
      </svg>
    </div>
  );
}
