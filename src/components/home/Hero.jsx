"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Headphones,
  ShieldCheck,
  Star,
  TrendingUp,
  Search,
  Send,
} from "lucide-react";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";

const trustItems = [
  { icon: ShieldCheck, title: "Trusted by", detail: "100+ Brands" },
  { icon: TrendingUp, title: "Proven Results", detail: "in Digital Growth" },
  { icon: Headphones, title: "Dedicated Support", detail: "Always" },
  { icon: Star, title: "4.8/5 Client", detail: "Satisfaction" },
];

export default function Hero() {
  return (
    <div className="home-hero relative isolate flex min-h-[760px] w-full items-center overflow-hidden bg-[radial-gradient(circle_at_72%_12%,rgba(191,219,254,0.8),transparent_29%),radial-gradient(circle_at_49%_8%,rgba(251,207,232,0.7),transparent_34%),linear-gradient(115deg,#fff8fc_0%,#fff_50%,#edf4ff_100%)] pt-20 sm:min-h-[820px] lg:min-h-[820px]">
      <style jsx>{`
        @keyframes bobSlow {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes bobMedium {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-13px);
          }
        }

        .bob-slow {
          animation: bobSlow 3.4s ease-in-out infinite;
          will-change: transform;
        }

        .bob-medium {
          animation: bobMedium 2.8s ease-in-out infinite;
          will-change: transform;
        }
      `}</style>

      <div
        aria-hidden="true"
        className="absolute -left-40 top-[8%] h-[500px] w-[500px] rounded-full border-[40px] border-pink-100/40"
      />
      <div
        aria-hidden="true"
        className="absolute right-[32%] top-[-22%] h-[540px] w-[540px] rounded-full bg-pink-200/20 blur-2xl"
      />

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
              <path
                d="M4 10C98 2 210 4 356 8"
                fill="none"
                stroke="#ed1c24"
                strokeLinecap="round"
                strokeWidth="5"
              />
            </svg>
          </p>

          <p className="mt-6 max-w-[580px] text-sm leading-6 text-zinc-700 sm:text-base sm:leading-7">
            SEO, PPC, social media and web development, built around one goal:
            more qualified leads for your business. Trusted by brands in
            Dehradun, across India and overseas.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/contact-us/"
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
                    index === 3
                      ? "fill-amber-400 text-amber-400"
                      : "text-red-600"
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

        {/* Right Side: Base Hero Visual + Custom Floating Icons & Cards */}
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

            {/* Top-Left: Google "G" Badge */}
            <div
              className="bob-slow pointer-events-none absolute left-[13%] top-[16%] z-20"
              style={{ animationDelay: "0s" }}
            >
              <div className="flex h-12 w-12 -rotate-12 items-center justify-center rounded-2xl border-b-4 border-slate-300 bg-white shadow-xl sm:h-14 sm:w-14">
                <span className="bg-gradient-to-tr from-blue-600 via-red-500 to-amber-400 bg-clip-text text-2xl font-black text-transparent sm:text-3xl">
                  G
                </span>
              </div>
            </div>

            {/* Top-Left-Center: Instagram Badge */}
            <div
              className="bob-medium pointer-events-none absolute left-[28%] top-[9%] z-20"
              style={{ animationDelay: "0.5s" }}
            >
              <div className="flex h-12 w-12 rotate-6 items-center justify-center rounded-2xl border-b-4 border-pink-700/50 bg-gradient-to-tr from-amber-400 via-pink-600 to-purple-600 text-white shadow-xl sm:h-14 sm:w-14">
                <FaInstagram className="h-7 w-7 sm:h-8 sm:w-8" />
              </div>
            </div>

            {/* Below Google: SEO Search Bar Pill */}
            <div
              className="bob-medium pointer-events-none absolute left-[12%] top-[33%] z-20"
              style={{ animationDelay: "0.9s" }}
            >
              <div className="flex -rotate-6 items-center gap-3 rounded-xl border-b-4 border-slate-300 bg-white px-3.5 py-2 shadow-xl">
                <span className="text-xs font-extrabold tracking-wide text-zinc-900 sm:text-sm">
                  SEO
                </span>
                <span className="h-4 w-[1px] bg-slate-200" />
                <Search className="h-4 w-4 text-slate-600" />
              </div>
            </div>

            {/* Top-Right: "More Traffic / More Leads" Card + Paper Plane */}
            <div
              className="bob-slow pointer-events-none absolute right-[10%] top-[11%] z-20 flex items-center gap-2"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="flex -rotate-6 items-center gap-2.5 rounded-2xl border-b-4 border-slate-300 bg-white px-3.5 py-2.5 shadow-xl">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div className="leading-tight">
                  <p className="text-[11px] font-extrabold text-zinc-900 sm:text-xs">
                    More Traffic
                  </p>
                  <p className="text-[11px] font-extrabold text-zinc-900 sm:text-xs">
                    More Leads
                  </p>
                </div>
              </div>

              <div className="bob-medium -mt-6 flex h-8 w-8 rotate-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg">
                <Send className="h-4 w-4" />
              </div>
            </div>

            {/* Right Stack 1: Facebook Badge */}
            <div
              className="bob-medium pointer-events-none absolute right-[4%] top-[44%] z-20"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="flex h-11 w-11 rotate-6 items-center justify-center rounded-2xl border-b-4 border-blue-800 bg-blue-600 text-white shadow-xl sm:h-12 sm:w-12">
                <FaFacebookF className="h-5 w-5" />
              </div>
            </div>

            {/* Right Stack 2: LinkedIn Badge */}
            <div
              className="bob-slow pointer-events-none absolute right-[6%] top-[58%] z-20"
              style={{ animationDelay: "0.7s" }}
            >
              <div className="flex h-11 w-11 -rotate-3 items-center justify-center rounded-2xl border-b-4 border-sky-800 bg-sky-600 text-white shadow-xl sm:h-12 sm:w-12">
                <FaLinkedinIn className="h-5 w-5" />
              </div>
            </div>

            {/* Right Stack 3: YouTube Badge */}
            <div
              className="bob-medium pointer-events-none absolute right-[13%] top-[71%] z-20"
              style={{ animationDelay: "1.1s" }}
            >
              <div className="flex h-11 w-11 rotate-6 items-center justify-center rounded-2xl border-b-4 border-red-800 bg-red-600 text-white shadow-xl sm:h-12 sm:w-12">
                <FaYoutube className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}