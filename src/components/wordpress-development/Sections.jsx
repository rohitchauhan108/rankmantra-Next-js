"use client";

import Image from "next/image";
import { CalendarCheck, ChartNoAxesCombined, Check, Rocket, ShieldCheck } from "lucide-react";
import { photo } from "@/components/web-develop/Sections";
import { Clipped, Grid } from "./shapes";

export function Intro() {
  return (
    <section className="bg-white px-5 pb-14 pt-10 sm:px-8 lg:pb-16 lg:pt-14">
      <div data-motion="intro" className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[auto_1fr] lg:gap-16">
        <h2 className="border-l-[6px] border-red-200 pl-6 text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:pl-8 lg:text-5xl lg:leading-[1.15]">
          Crafting Custom<br />Digital <span className="text-red-600">Journeys</span>
        </h2>
        <p className="text-base leading-relaxed text-gray-600 lg:border-l-2 lg:border-gray-200 lg:pl-16 lg:text-lg">
          We specialize in delivering high-quality WordPress development services tailored to your business goals. From
          custom themes and plugins to performance optimization and long-term support, we build websites that look great,
          work seamlessly, and grow with you.
        </p>
      </div>
    </section>
  );
}

const steps = [
  { title: "Schedule a call", text: "Discuss your goals and requirements with our experts.", Icon: CalendarCheck },
  { title: "Get your plan", text: "Receive a tailored solution and project roadmap.", Icon: ShieldCheck },
  { title: "Go online", text: "We build, test, and launch your WordPress site.", Icon: Rocket },
];

/* The band is pulled up over the section before it, so its wavy top edge has something to cut into. */
export function Steps() {
  const wave = "absolute inset-x-0 h-[50px] w-full sm:h-[80px] lg:h-[110px]";
  return (
    <section className="relative -mt-[50px] text-white sm:-mt-[80px] lg:-mt-[110px]">
      <svg aria-hidden="true" viewBox="0 0 1440 110" preserveAspectRatio="none" className={`${wave} top-0`}>
        <path d="M0 62 C110 84 190 100 320 96 C480 90 560 56 720 58 C860 60 920 82 1060 72 C1220 60 1340 36 1440 0 V111 H0Z" fill="#450a0a" />
      </svg>
      <div className="pt-[49px] sm:pt-[79px] lg:pt-[109px]">
        <div className="relative overflow-hidden bg-gradient-to-b from-[#450a0a] via-[#2a0a0e] to-[#2a0a0e] px-5 pb-28 pt-12 sm:px-8 sm:pb-36 lg:pb-44 lg:pt-10">
          <Grid dark />
          <div aria-hidden="true" className="absolute -bottom-28 -right-20 h-72 w-[34rem] rounded-full bg-red-600/60 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[22rem_1fr] lg:items-center lg:gap-12 xl:grid-cols-[26rem_1fr]">
            <h2 data-motion="rise" className="text-3xl leading-[1.2] text-white sm:text-4xl xl:text-[2.75rem] xl:leading-[1.2]">
              3-Steps to Make Your Business an <span className="text-red-500">Online Powerhouse</span>
            </h2>
            <ol data-motion="row" className="grid gap-12 md:grid-cols-3 md:gap-8">
              {steps.map(({ title, text, Icon }, i) => (
                <li key={title} className="relative">
                  <span className="relative grid h-[88px] w-[88px] place-items-center rounded-full bg-gradient-to-b from-white to-red-100 text-[#450a0a] md:ml-7">
                    <Icon size={40} strokeWidth={1.7} aria-hidden="true" />
                    <span className="absolute -right-4 -top-6 grid h-11 w-11 place-items-center rounded-full bg-red-600 text-lg font-bold text-white">{i + 1}</span>
                  </span>
                  {i < steps.length - 1 && (
                    <span data-link aria-hidden="true" className="absolute left-[148px] right-[-44px] top-11 hidden border-t-2 border-dashed border-red-600 md:block">
                      <span className="absolute -left-1 -top-[5px] h-2 w-2 rounded-full bg-red-600" />
                      <span className="absolute -right-1 -top-[5px] h-2 w-2 rounded-full bg-red-600" />
                    </span>
                  )}
                  <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
                  <p className="mt-2 max-w-[16rem] leading-relaxed text-red-100/80">{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <svg aria-hidden="true" viewBox="0 0 1440 110" preserveAspectRatio="none" className={`${wave} -bottom-px`}>
            <path d="M0 46 C100 14 200 2 330 22 C470 44 560 70 720 62 C880 54 960 38 1120 62 C1250 80 1350 66 1440 48 V110 H0Z" fill="#fff" />
          </svg>
        </div>
      </div>
    </section>
  );
}

const reasons = [
  "WordPress Experts with Real-World Experience",
  "Custom, Scalable & Future-Ready Solutions",
  "Performance, Security & SEO Best Practices",
  "Ongoing Support & Maintenance",
];
const gains = ["Higher Visibility", "Better Performance", "More Growth"];
const photoShape = [[56, 0], [456, 0], [504, 262], [0, 290]];

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-14 sm:px-8 lg:py-16">
      <svg aria-hidden="true" viewBox="0 0 400 180" preserveAspectRatio="none" className="absolute right-0 top-0 hidden h-[180px] w-[400px] lg:block">
        <path d="M0 30 C130 0 280 50 400 0 V150 C230 150 130 90 0 30Z" fill="#fee2e2" opacity="0.6" />
      </svg>
      <div data-motion="split" className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-[640px] pl-[12%]">
          <svg aria-hidden="true" viewBox="0 0 580 290" className="absolute inset-0 h-full w-full overflow-visible">
            <defs><linearGradient id="wp-blob" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#dc2626" /><stop offset="1" stopColor="#f87171" /></linearGradient></defs>
            <path d="M150 62 C60 76 0 110 0 168 C0 220 50 262 130 276 Z" fill="url(#wp-blob)" />
          </svg>
          <Clipped id="wp-why-photo" width={504} height={290} points={photoShape} radius={56} className="relative aspect-[504/290]">
            <Image src={photo("photo-1460925895917-afdab827c52f")} alt="Website analytics open on a laptop" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover object-left" />
          </Clipped>
          <div data-move="grow 800" className="absolute -bottom-8 left-0 flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-[0_14px_30px_rgba(127,29,29,0.2)] sm:bottom-4 sm:left-[7%] sm:px-7 sm:py-5">
            <ChartNoAxesCombined size={44} strokeWidth={1.6} aria-hidden="true" className="text-red-600" />
            <ul className="text-sm font-bold leading-relaxed text-gray-900">
              {gains.map((g) => <li key={g}>{g}</li>)}
            </ul>
          </div>
        </div>
        <div>
          <h2 className="text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            Why Choose<br /><span className="text-red-600">RankMantra?</span>
          </h2>
          <ul className="mt-8 space-y-5">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-center gap-4 font-medium text-gray-800 md:text-lg">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-red-100 text-red-700"><Check size={19} strokeWidth={3} aria-hidden="true" /></span>
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
