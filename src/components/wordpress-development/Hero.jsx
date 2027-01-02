"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers, Zap } from "lucide-react";
import { SiWordpress } from "react-icons/si";
import { HeroBackdrop } from "@/components/ui/ServiceHero";
import { TiltCard } from "@/components/home/fx";
import { scrollToContact } from "@/components/web-develop/ui";
import motion from "@/components/ui/SectionMotion.module.css";
import { Stage, onQuad, primaryButton, roundedPath } from "./shapes";

/* This page, open in the WordPress editor. A drawing, so it is hidden from screen readers. */
function WordPressEditor() {
  const bar = "rounded-full bg-white/25";
  return (
    <div aria-hidden="true" className="absolute inset-0 flex flex-col bg-[#f0f0f1]">
      <div className="flex h-9 shrink-0 items-center gap-3 border-b border-[#dcdcde] bg-white pr-3">
        <span className="grid h-9 w-11 place-items-center bg-[#1d2327] text-white"><SiWordpress size={21} /></span>
        <span className="grid h-5 w-5 place-items-center rounded-sm bg-[#2271b1] text-base font-bold leading-none text-white">+</span>
        <span className="h-1.5 w-8 rounded-full bg-[#c3c4c7]" />
        <span className="h-1.5 w-8 rounded-full bg-[#c3c4c7]" />
        <span className="ml-auto h-5 w-16 rounded-sm bg-[#2271b1]" />
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="w-11 shrink-0 space-y-[15px] bg-[#1d2327] px-3 pt-4">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <span key={i} className={`block h-3 rounded-[3px] ${i === 2 ? "bg-[#72aee6]" : "bg-white/25"}`} />
          ))}
        </div>
        <div className="min-w-0 flex-1 p-3">
          <div className="flex h-full flex-col bg-white shadow-sm">
            <div className="relative m-2 mb-0 h-[142px] shrink-0 outline outline-2 outline-[#2271b1]">
              <Image
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1172&auto=format&fit=crop"
                alt=""
                fill
                priority
                sizes="320px"
                className="object-cover"
              />
              <div className="absolute inset-0 flex flex-col justify-end gap-2.5 bg-gradient-to-r from-[#450a0a]/95 to-[#7f1d1d]/40 px-4 pb-4">
                <span className="text-[23px] font-bold leading-[1.1] text-white">WordPress<br />Development</span>
                <span className={`h-1.5 w-32 ${bar}`} />
                <span className="h-4 w-16 rounded-full bg-red-600" />
              </div>
              <div className="absolute left-2 top-2 flex gap-1.5 rounded-sm border border-[#1d2327] bg-white px-1.5 py-1">
                {[0, 1, 2, 3].map((i) => <span key={i} className="h-2 w-2 rounded-[2px] bg-[#1d2327]" />)}
              </div>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2 p-2">
              {["bg-red-100", "bg-red-200", "bg-red-100"].map((tone, i) => (
                <div key={i} className="flex flex-col gap-1.5">
                  <span className={`flex-1 rounded-sm ${tone}`} />
                  <span className="h-1.5 w-full rounded-full bg-[#dcdcde]" />
                  <span className="h-1.5 w-2/3 rounded-full bg-[#dcdcde]" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-[92px] shrink-0 space-y-3 border-l border-[#dcdcde] bg-white p-3">
          <span className="block h-1.5 w-10 rounded-full bg-[#1d2327]" />
          <div className="grid grid-cols-3 gap-1.5">
            {["#dc2626", "#7f1d1d", "#161110", "#faf7f5", "#fecaca", "#2271b1"].map((c) => (
              <span key={c} style={{ backgroundColor: c }} className="aspect-square rounded-full border border-black/10" />
            ))}
          </div>
          <span className="block h-1.5 w-12 rounded-full bg-[#1d2327]" />
          <span className="block h-5 rounded-sm border border-[#c3c4c7]" />
          <span className="block h-5 rounded-sm border border-[#c3c4c7]" />
          <span className="block h-1.5 w-8 rounded-full bg-[#1d2327]" />
          <span className="relative block h-1 rounded-full bg-[#c3c4c7]">
            <span className="absolute -top-1 left-1/2 h-3 w-3 rounded-full bg-[#2271b1]" />
          </span>
        </div>
      </div>
    </div>
  );
}

const features = [
  { Icon: SiWordpress, label: ["Custom", "Development"] },
  { Icon: Zap, label: ["Fast &", "Secure"] },
  { Icon: Layers, label: ["Scalable", "Solutions"] },
];

const screen = [[104, 116], [572, 84], [536, 424], [36, 424]];

/* The editor on a glowing screen, with two panes of glass behind it. */
function EditorScene() {
  return (
    <Stage width={640} height={540} className={`${motion.center} mx-auto [--s:0.5] min-[420px]:[--s:0.58] sm:[--s:0.9] lg:[--s:0.78] xl:[--s:1]`}>
      <svg aria-hidden="true" viewBox="0 0 640 540" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <defs>
          <linearGradient id="wp-pane-top" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ef4444" stopOpacity="0.75" /><stop offset="1" stopColor="#fda4af" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="wp-pane-back" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#ef4444" stopOpacity="0.6" /><stop offset="0.55" stopColor="#7A6960" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0.08" />
          </linearGradient>
          <filter id="wp-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16" /></filter>
        </defs>
        <circle cx="190" cy="160" r="176" stroke="#fff" strokeOpacity="0.1" />
        <circle cx="190" cy="160" r="98" stroke="#fff" strokeOpacity="0.08" />
        <path className={motion.side} style={{ "--from": "-90px 50px" }} d={roundedPath([[222, 58], [566, 58], [520, 300], [180, 300]], 46)} fill="url(#wp-pane-top)" />
        <path className={motion.side} style={{ "--from": "-130px -60px" }} d={roundedPath([[290, 190], [620, 204], [556, 470], [188, 522]], 44)} fill="url(#wp-pane-back)" stroke="#fff" strokeOpacity="0.16" />
        <path d={roundedPath([[98, 118], [560, 100], [530, 436], [22, 436]], 24)} fill="#ef4444" filter="url(#wp-glow)" opacity="0.75" />
        <path d={roundedPath([[98, 120], [570, 92], [534, 434], [24, 434]], 22)} fill="#dc2626" />
      </svg>
      <div className="absolute left-0 top-0 overflow-hidden rounded-[16px]" style={onQuad(560, 400, screen)}>
        <WordPressEditor />
      </div>
      <span aria-hidden="true" className={`${motion.pop} absolute left-[450px] top-[8px] grid h-[94px] w-[94px] place-items-center rounded-full border border-white/15 bg-[#1e2f57] text-white shadow-[0_14px_30px_rgba(0,0,0,0.5)]`}>
        <SiWordpress size={54} />
      </span>
    </Stage>
  );
}

/* Where the dark hero ends; the strip under it fades from grey and red to white. */
const edge = "M0 116 C130 116 200 158 350 158 C520 158 600 66 750 68 C890 70 960 142 1110 142 C1260 142 1350 84 1440 8 V200 H0Z";

function HeroWave() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[90px] w-full sm:h-[140px] lg:h-[200px]">
      <defs>
        <linearGradient id="wp-wave-hue">
          <stop offset="0.3" stopColor="#57534e" stopOpacity="0" /><stop offset="0.48" stopColor="#57534e" stopOpacity="0.8" />
          <stop offset="0.72" stopColor="#a8a29e" stopOpacity="0.6" /><stop offset="0.88" stopColor="#f87171" stopOpacity="0.7" /><stop offset="1" stopColor="#dc2626" />
        </linearGradient>
        <linearGradient id="wp-wave-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.2" stopColor="#fff" /><stop offset="0.85" stopColor="#000" />
        </linearGradient>
        <mask id="wp-wave-mask"><rect width="1440" height="200" fill="url(#wp-wave-fade)" /></mask>
      </defs>
      <path d={edge} fill="#fff" />
      <path d={edge} fill="url(#wp-wave-hue)" mask="url(#wp-wave-mask)" />
      <path d="M0 116 C130 116 200 158 350 158 C480 158 560 112 720 114 C880 116 940 178 1120 178 C1270 178 1370 130 1440 84 V200 H0Z" fill="#fff" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#161110] px-5 pb-32 pt-28 text-white sm:px-8 sm:pb-44 lg:pb-52 lg:pt-32">
      <HeroBackdrop />
      <div aria-hidden="true" className="absolute -bottom-24 right-0 h-80 w-[36rem] rounded-full bg-red-600/40 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-8">
        <div>
          <p className="inline-block rounded-full border border-white/25 bg-white/5 px-5 py-2 text-sm font-semibold">Expert WP Solutions</p>
          <h1 className="mt-6 text-[2.75rem] leading-[1.08] text-white sm:text-7xl lg:text-6xl xl:text-7xl">
            WordPress{" "}
            <span className="relative block w-fit !italic">
              Development
              <svg aria-hidden="true" viewBox="0 0 340 26" fill="none" className="absolute -bottom-4 right-0 w-3/4 overflow-visible">
                <defs>
                  <linearGradient id="wp-swoosh"><stop stopColor="#dc2626" stopOpacity="0" /><stop offset="0.45" stopColor="#ef4444" /><stop offset="0.65" stopColor="#fbbf24" /><stop offset="1" stopColor="#dc2626" stopOpacity="0" /></linearGradient>
                </defs>
                <path d="M0 16 C90 26 130 20 180 11 C230 2 290 4 340 14 C290 9 235 9 184 17 C130 26 80 27 0 16Z" fill="url(#wp-swoosh)" />
              </svg>
            </span>
          </h1>
          <p className="mt-9 max-w-[30rem] text-base leading-relaxed text-gray-300 md:text-lg">
            Build a high-performance, scalable &amp; business-ready website with our custom WordPress development services.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <button type="button" onClick={scrollToContact} className={`${primaryButton} focus-visible:outline-white`}>
              Get Started <ArrowUpRight size={18} aria-hidden="true" />
            </button>
            <Link
              href="/our-work/web-development/"
              className="rounded-full border border-white/40 px-6 sm:px-7 py-3.5 font-bold transition-colors hover:bg-white hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              View Our Work
            </Link>
          </div>
          <ul className="mt-10 flex gap-8 sm:gap-14">
            {features.map(({ Icon, label }) => (
              <li key={label[0]} className="text-sm font-semibold leading-snug sm:text-base">
                <Icon size={28} aria-hidden="true" className="mb-3" />
                {label[0]}<br />{label[1]}
              </li>
            ))}
          </ul>
        </div>
        <TiltCard max={6} glare={false}><EditorScene /></TiltCard>
      </div>
      <HeroWave />
    </section>
  );
}
