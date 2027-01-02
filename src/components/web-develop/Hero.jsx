"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValue } from "framer-motion";
import { HeroBackdrop } from "@/components/ui/ServiceHero";
import ExplodedSite from "./ExplodedSite";
import { scrollToContact } from "./ui";

const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

/* Pins the hero for part of a screen of scrolling and reports how far through that the visitor is.
   A hero taller than the window first scrolls to its bottom edge, then pins, so the site is in view. */
function usePinnedScroll() {
  const wrapper = useRef(null);
  const hero = useRef(null);
  const progress = useMotionValue(0);
  const [top, setTop] = useState(0);

  const range = useCallback(() => {
    const overflow = Math.max(0, hero.current.offsetHeight - window.innerHeight);
    const start = wrapper.current.getBoundingClientRect().top + window.scrollY + overflow;
    const pinned = wrapper.current.offsetHeight - hero.current.offsetHeight;
    return { overflow, start, length: pinned * 0.8 }; // the last fifth holds the opened view
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const { start, length } = range();
      progress.set(Math.min(1, Math.max(0, (window.scrollY - start) / length)));
    };
    const onResize = () => { setTop(-range().overflow); onScroll(); };
    onResize();
    const ro = new ResizeObserver(onResize);
    ro.observe(hero.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [progress, range]);

  return { wrapper, hero, progress, top };
}

export function PinnedHero({ eyebrow, title, highlight, lead, layers }) {
  const { wrapper, hero, progress, top } = usePinnedScroll();
  return (
    <div ref={wrapper} className="relative bg-[#161110]">
    <section ref={hero} style={{ top }} className="sticky flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#161110] px-5 pb-16 pt-24 text-white sm:px-8 lg:pb-20 lg:pt-28">
      <HeroBackdrop />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <p className="font-semibold text-gray-300">{eyebrow}</p>
          <h1 className="mt-4 text-balance text-[3.2rem] leading-[1.02] text-white sm:text-7xl lg:text-[4.2rem] xl:text-[5.8rem]">
            {title} <span className="text-red-500">{highlight}</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-gray-300 md:text-lg">
            {lead}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToContact}
              className={`rounded-full bg-white px-8 py-4 font-bold text-red-700 shadow-[0_6px_0_#7f1d1d] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#7f1d1d] ${ring}`}
            >
              Schedule a call
            </button>
          </div>
        </div>
        <ExplodedSite progress={progress} layers={layers} />
      </div>
    </section>
    {/* The distance the hero stays pinned for (padding would not count for sticky) */}
    <div aria-hidden="true" className="h-[75vh]" />
    </div>
  );
}

export default function Hero() {
  return (
    <PinnedHero
      eyebrow="High-Performance Solutions"
      title="Web" highlight="Development"
      lead="RankMantra is one of the leading digital agencies and you can hire us to create website design, digital marketing and website application development."
    />
  );
}
