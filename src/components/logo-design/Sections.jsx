"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarCheck, ClipboardList, Rocket } from "lucide-react";
import { scrollToContact } from "@/components/web-develop/ui";
import { CheckList } from "@/components/seo/Sections";
import { Grid, primaryButton } from "@/components/wordpress-development/shapes";
import { BusinessCards } from "./Art";
import { ToolTile } from "./Logos";

const red = "text-red-600";
const bigHeading = "text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]";

const tools = [["ai", "Adobe Illustrator"], ["ps", "Adobe Photoshop"], ["canva", "Canva"], ["looka", "Looka"]];

export function Services() {
  return (
    <section className="bg-white px-5 pb-16 sm:px-8 lg:pb-20">
      <div className="mx-auto max-w-7xl">
        <div data-motion="intro" className="grid gap-5 lg:grid-cols-2 lg:items-center">
          <h2 className={bigHeading}>Services <span className={red}>We Provide</span></h2>
          <p className="max-w-2xl border-l-[3px] border-red-500 pl-6 text-base leading-relaxed text-gray-600 lg:pl-8 lg:text-lg lg:leading-relaxed">
            End-to-end logo design solutions using industry-leading tools to create a strong and lasting brand identity for your business.
          </p>
        </div>
        <ul data-motion="row" className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-9">
          {tools.map(([tool, name]) => (
            <li key={tool} className="flex flex-col items-center rounded-[28px] border border-[#f3ece8] bg-white px-4 py-7 text-center font-bold text-gray-900 shadow-[0_16px_30px_-10px_rgba(127,29,29,0.16)] sm:text-lg">
              <ToolTile tool={tool} className="mb-5 h-20 w-20 rounded-[20px] text-[36px] shadow-[0_8px_18px_rgba(22,17,16,0.18)] sm:h-24 sm:w-24 sm:text-[44px]" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const logos = [
  ["di", "DI: Quality, Trust, Natural"],
  ["ramesh-tyres-insurance", "Ramesh Tyres & Insurance Centre"],
  ["medintegrity-group", "MedIntegrity Group"],
  ["elitework-solutions", "EliteWork Solutions"],
  ["rudra-financial-services", "Rudra Financial Services"],
  ["ashtanga-yoga", "Ashtanga Yoga & Wellness Center"],
];

export function Showcase() {
  return (
    <section className="bg-white px-5 pb-16 sm:px-8 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <ul data-motion="row" aria-label="Logo designs" className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
          {logos.map(([file, name]) => (
            <li key={file} className="aspect-[19/17] rounded-[20px] border border-[#f3ece8] bg-white p-3 shadow-[0_12px_22px_-6px_rgba(22,17,16,0.22)] sm:rounded-[26px] sm:p-4">
              <span className="relative block h-full w-full">
                <Image src={`/images/logo-design/${file}.webp`} alt={`${name} logo`} fill sizes="(min-width: 640px) 220px, 45vw" className="object-contain" />
              </span>
            </li>
          ))}
        </ul>
        <div data-motion="openRight" className="lg:border-l-2 lg:border-red-100 lg:py-4 lg:pl-14">
          <h2 className="text-3xl leading-[1.18] text-gray-900 sm:text-4xl sm:leading-[1.18] xl:text-[2.9rem] xl:leading-[1.18]">
            400+ Logo Designs <br className="hidden sm:block" />Created Using <span className={`sm:block ${red}`}>Canva, Looka, <br className="hidden sm:block" />Adobe Illustrator <br className="hidden sm:block" />and Adobe Photoshop.</span>
          </h2>
          <div className="relative mt-8 w-fit">
            <button type="button" onClick={scrollToContact} className={`${primaryButton} focus-visible:outline-red-600`}>
              Contact Us <ArrowUpRight size={18} aria-hidden="true" />
            </button>
            <svg aria-hidden="true" viewBox="0 0 28 28" className="absolute -right-8 -top-5 h-7 w-7" stroke="#ef4444" strokeWidth="3" strokeLinecap="round"><path d="M4 14 L8 3 M11 19 L22 9 M13 26 H25" /></svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Identity() {
  return (
    <section className="bg-white px-5 pb-20 sm:px-8 sm:pb-24 lg:pb-32">
      <div data-motion="panel" className="relative mx-auto grid max-w-[82rem] items-center overflow-hidden rounded-[36px] bg-gradient-to-br from-[#fff7f6] via-red-50 to-[#fbd5d5] lg:grid-cols-[1fr_auto]">
        <Grid />
        <div className="relative z-10 px-5 pb-10 pt-12 sm:px-10 lg:py-10 lg:pl-12 lg:pr-4">
          <h2 className="text-3xl leading-[1.15] text-gray-900 sm:text-4xl xl:text-5xl xl:leading-[1.15]">Professional<br /><span className={red}>Brand Identity</span></h2>
          <p className="mt-5 max-w-[31rem] text-base leading-relaxed text-gray-600 md:text-lg">
            RankMantra specializes in crafting custom brand identities that help businesses unlock their full potential.
          </p>
          <CheckList items={["Communicate your brand values", "Build a strong & memorable identity", "Stand out in a competitive market", "Drive trust and business growth"]} />
        </div>
        <div className="relative"><BusinessCards /></div>
      </div>
    </section>
  );
}

const steps = [
  { title: "Schedule a Call", text: "Get in touch with us to discuss your brand, vision, and logo requirements.", Icon: CalendarCheck },
  { title: "Get Your Plan", text: "We understand your needs and share a tailored design approach and timeline.", Icon: ClipboardList },
  { title: "Win Online", text: "Receive your custom logo designs, finalize your favorite, and start building your brand.", Icon: Rocket },
];

/* Pulled up over the section before it, so the wavy top edge has something to cut into. */
export function Steps() {
  const wave = "absolute inset-x-0 h-[50px] w-full sm:h-[70px] lg:h-[90px]";
  return (
    <section className="relative -mt-[50px] text-white sm:-mt-[70px] lg:-mt-[90px]">
      <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className={`${wave} top-0`}>
        <path d="M0 2 C70 30 150 34 240 26 C340 16 440 8 560 10 L400 91 H0Z M1300 70 C1360 66 1400 58 1440 46 V91 H1280Z" fill="#dc2626" />
        <path d="M0 84 C90 92 160 70 260 42 C360 16 470 8 580 10 C720 12 760 36 880 34 C1020 30 1160 68 1290 70 C1350 70 1400 64 1440 56 V91 H0Z" fill="#161110" />
      </svg>
      <div className="pt-[49px] sm:pt-[69px] lg:pt-[89px]">
        <div className="relative bg-[#161110] px-5 pb-24 sm:px-8 sm:pb-32 lg:pb-36">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <Grid dark />
            <span className="absolute -bottom-32 -left-56 h-[28rem] w-[30rem] rounded-full bg-red-700/50 blur-3xl" />
            <span className="absolute -bottom-32 -right-56 h-[28rem] w-[30rem] rounded-full bg-red-700/50 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-7xl">
            <h2 data-motion="rise" className="text-center text-3xl leading-[1.2] text-white sm:text-4xl lg:text-5xl lg:leading-[1.2]">
              3-Steps to Make Your Business <br className="hidden sm:block" />an <span className="text-red-500">Online Powerhouse</span>
            </h2>
            <ol data-motion="row" className="mt-20 grid gap-20 md:grid-cols-3 md:gap-10 lg:gap-[84px]">
              {steps.map(({ title, text, Icon }, i) => (
                <li key={title} className="relative flex flex-col items-center rounded-[28px] border border-white/15 bg-white/[0.07] px-6 pb-9 pt-16 text-center">
                  <span className="absolute -top-12 flex h-[98px] w-[98px] flex-col items-center justify-center rounded-full border-[5px] border-red-600 bg-gradient-to-b from-white to-red-100 text-red-600">
                    <span className="text-2xl font-bold leading-none">{i + 1}</span>
                    <Icon size={30} strokeWidth={2} aria-hidden="true" className="mt-1" />
                  </span>
                  <h3 className="text-xl font-bold text-white lg:text-2xl">{title}</h3>
                  <p className="mt-3 max-w-[17rem] leading-relaxed text-red-100/80">{text}</p>
                  {i < steps.length - 1 && <ArrowRight data-link aria-hidden="true" size={34} className="absolute left-[calc(100%+3px)] top-1/2 hidden -translate-y-1/2 text-red-200 md:block lg:left-[calc(100%+25px)]" />}
                </li>
              ))}
            </ol>
            <div data-motion="rise" className="mt-8 text-center">
              <button type="button" onClick={scrollToContact} className={`${primaryButton} !px-10 focus-visible:outline-white`}>
                Get Started <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
          <svg aria-hidden="true" viewBox="0 0 1440 90" preserveAspectRatio="none" className={`${wave} -bottom-px`}>
            <path d="M0 36 C80 20 160 20 260 36 C350 50 420 66 500 84 V91 H0Z M1180 84 C1290 74 1370 46 1440 12 V91 H1100Z" fill="#dc2626" />
            <path d="M0 80 C60 52 130 38 220 40 C380 44 500 82 660 82 C800 82 880 66 1000 68 C1100 70 1160 82 1250 80 C1330 76 1390 66 1440 54 V91 H0Z" fill="#fff" />
          </svg>
        </div>
      </div>
    </section>
  );
}

const work = [
  ["eazy-minds", "Eazy Minds Health & Behavioral Services"],
  ["andre-loonstra-beheer", "Andre Loonstra Beheer BV"],
  ["mayra-associates", "Mayra Associates"],
  ["propdoon-estates", "PropDoon Estates"],
];

export function Work() {
  const arrow = (flip) => (
    <svg aria-hidden="true" viewBox="0 0 80 14" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`hidden w-20 shrink-0 sm:block ${flip ? "-scale-x-100" : ""}`}>
      <path d="M1 7 H78 M72 1 L78 7 L72 13" />
    </svg>
  );
  return (
    <section id="logo-work" className="scroll-mt-16 bg-white px-5 pb-14 pt-8 sm:px-8 lg:pb-16">
      <div data-motion="title" className="flex items-center justify-center gap-7">
        {arrow()}
        <h2 className={`text-center ${bigHeading}`}>Our <span className={red}>Logo Design</span> Work</h2>
        {arrow(true)}
      </div>
      <p data-motion="rise" className="mx-auto mt-4 max-w-3xl text-center text-base leading-relaxed text-gray-600 md:text-lg">A glimpse of our creative logo designs across different industries.</p>
      <ul data-motion="row" className="mx-auto mt-9 grid max-w-[82rem] grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-11">
        {work.map(([file, name]) => (
          <li key={file} className="aspect-[19/15] rounded-[28px] border border-[#f3ece8] bg-white p-3 shadow-[0_16px_30px_-10px_rgba(127,29,29,0.16)] sm:p-6">
            <span className="relative block h-full w-full">
              <Image src={`/images/logo-design/${file}.webp`} alt={`${name} logo`} fill sizes="(min-width: 1024px) 280px, 45vw" className="object-contain" />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
