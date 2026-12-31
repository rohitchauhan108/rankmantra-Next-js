"use client";

/* The portfolio's oxblood stage. A phone lies on it with a profile grid open,
   and three of the posts lift off the screen as the page loads. */

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaPinterestP, FaTumblr, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { EXTRUDE, NIGHT, Scene3D, StageFloor } from "@/components/our-work/shared";
import { scrollToContact } from "@/components/web-develop/ui";
import { PROFILE } from "./posts";

const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

/* Phone measurements in px, so a lifted post starts exactly on its own square of the grid. */
const BEZEL = 10;
const HEADER = 92;
const CELL_W = 92;
const CELL_H = 115;
const PHONE_W = CELL_W * 3 + BEZEL * 2;
const PHONE_H = HEADER + CELL_H * 4 + BEZEL * 2;

/* Which squares lift, and how far off the screen they end up. */
const LIFTED = [
  { index: 2, z: 90, scale: 1.3, delay: 0.5 },
  { index: 8, z: 110, scale: 1.35, delay: 0.7 },
  { index: 9, z: 110, scale: 1.35, delay: 0.9 },
];

const EASE = [0.22, 1, 0.36, 1];

function LiftingFeed() {
  const reduce = useReducedMotion();
  const move = (delay) => (reduce ? { duration: 0 } : { delay, duration: 1.2, ease: EASE });
  const lifted = new Set(LIFTED.map((l) => l.index));

  return (
    <Scene3D className="relative mx-auto h-[400px] w-full max-w-[620px] sm:h-[560px]" range={6} perspective={1500}>
      <div
        className="absolute left-1/2 top-[56%] scale-[0.66] sm:scale-100 lg:scale-[0.9] xl:scale-100"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute"
          style={{
            width: PHONE_W,
            height: PHONE_H,
            left: -PHONE_W / 2,
            top: -PHONE_H / 2,
            transform: "rotateX(48deg) rotateZ(-30deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* phone: the stacked shadows are its thickness */}
          <div className="absolute inset-0 rounded-[42px] bg-[#1a1717] shadow-[-2px_2px_0_#3a3230,-5px_5px_0_#2b2523,-9px_9px_0_#1f1a19,-14px_14px_0_#120e0e,-50px_60px_70px_rgba(0,0,0,0.7)]">
            <div className="absolute overflow-hidden rounded-[32px] bg-white" style={{ inset: BEZEL }}>
              <div className="flex items-center gap-3 px-4 pt-5" style={{ height: HEADER }}>
                <span className="rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] p-[3px]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg font-extrabold text-red-600">rm</span>
                </span>
                <span className="text-base font-bold leading-tight text-gray-900">
                  your brand
                  <span className="block text-[13px] font-medium text-gray-600">Posting every week</span>
                </span>
              </div>
              <div className="grid grid-cols-3">
                {PROFILE.map((p, i) => (
                  <span key={p.src} className="relative block border border-white bg-red-100" style={{ width: CELL_W, height: CELL_H }}>
                    {!lifted.has(i) && <Image src={p.src} alt="" fill sizes="92px" className="object-cover" priority />}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {LIFTED.map(({ index, z, scale, delay }) => {
            const place = {
              left: BEZEL + (index % 3) * CELL_W,
              top: BEZEL + HEADER + Math.floor(index / 3) * CELL_H,
              width: CELL_W,
              height: CELL_H,
            };
            return (
              <div key={index} className="absolute" style={{ ...place, transformStyle: "preserve-3d" }}>
                {/* the shadow it leaves on the screen */}
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-lg bg-[#3b0d12] blur-md"
                  initial={{ opacity: 0, z: 1 }}
                  animate={{ opacity: 0.35, z: 1 }}
                  transition={move(delay)}
                />
                <motion.span
                  className="absolute inset-0 overflow-hidden rounded-lg bg-white shadow-[-2px_2px_0_#fecaca,-4px_4px_0_#f3b5b5,-18px_22px_30px_rgba(26,7,9,0.45)]"
                  initial={{ z: 2, scale: 1 }}
                  animate={{ z, scale }}
                  transition={move(delay)}
                >
                  <Image src={PROFILE[index].src} alt={PROFILE[index].alt} fill sizes="140px" className="object-cover" priority />
                </motion.span>
              </div>
            );
          })}
        </div>
      </div>
    </Scene3D>
  );
}

const NETWORKS = [
  { Icon: FaInstagram, name: "Instagram", cls: "bg-gradient-to-tr from-amber-400 via-pink-600 to-purple-600 shadow-[0_4px_0_#831843]" },
  { Icon: FaFacebookF, name: "Facebook", cls: "bg-blue-600 shadow-[0_4px_0_#1e3a8a]" },
  { Icon: FaXTwitter, name: "X (Twitter)", cls: "bg-black shadow-[0_4px_0_#57534e]" },
  { Icon: FaYoutube, name: "YouTube", cls: "bg-red-600 shadow-[0_4px_0_#7f1d1d]" },
  { Icon: FaPinterestP, name: "Pinterest", cls: "bg-[#bd081c] shadow-[0_4px_0_#6b0410]" },
  { Icon: FaTumblr, name: "Tumblr", cls: "bg-[#36465d] shadow-[0_4px_0_#1b2431]" },
];

/* The networks we work on, on the hero's bottom edge where the portfolio pages have their switcher. */
function NetworkTray() {
  return (
    <div className="relative z-10 -mt-9 flex justify-center px-4 lg:-mt-11">
      <ul
        aria-label="Social networks we work on"
        className="flex gap-2.5 rounded-[22px] border border-[#eadfd9] bg-white px-3.5 pb-4 pt-3 shadow-[0_8px_0_#eadfd9,0_30px_50px_-20px_rgba(26,7,9,0.45)] sm:gap-4 sm:px-5 lg:gap-7 lg:px-7 lg:pb-5 lg:pt-4"
      >
        {NETWORKS.map(({ Icon, name, cls }) => (
          <li key={name} className="flex items-center gap-2.5">
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white sm:h-11 sm:w-11 ${cls}`}>
              <Icon size={20} aria-hidden="true" />
            </span>
            <span className="sr-only text-sm font-semibold text-gray-800 lg:not-sr-only">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="bg-[#FEFAF8]">
      <section
        className="relative overflow-hidden px-5 pb-24 pt-28 text-white sm:px-8 lg:pb-28 lg:pt-28"
        style={{ background: `radial-gradient(ellipse 70% 60% at 70% 45%, #4a1016 0%, #2a0a0e 45%, ${NIGHT} 80%)` }}
      >
        <StageFloor />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h1
              className="text-[3.1rem] leading-[1] text-white sm:text-7xl lg:text-[4.9rem] xl:text-[5.9rem]"
              style={{ textShadow: EXTRUDE }}
            >
              Social Media <span className="text-red-500">Marketing</span>
            </h1>
            <p className="mt-8 max-w-[35rem] text-base leading-relaxed text-white/80 md:text-lg">
              RankMantra&apos;s social media marketing packages start at $150 a month. We set up and optimise your
              accounts, create your content, post on a regular schedule and manage your pages, and send you a progress
              report every month.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={scrollToContact}
                className={`rounded-full bg-red-600 px-8 py-4 font-bold text-white shadow-[0_6px_0_#7f1d1d,0_18px_40px_-10px_rgba(220,38,38,0.8)] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#7f1d1d,0_12px_30px_-10px_rgba(220,38,38,0.8)] ${ring}`}
              >
                Schedule a call
              </button>
              <Link
                href="/our-work/social-media-marketing/"
                className={`rounded-full border border-white/30 px-8 py-4 font-bold text-white transition hover:bg-white/10 ${ring}`}
              >
                See our work
              </Link>
            </div>
          </div>
          <LiftingFeed />
        </div>
      </section>
      <NetworkTray />
    </div>
  );
}
