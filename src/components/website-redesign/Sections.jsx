"use client";

import { ArrowRight } from "lucide-react";
import { focusRing, scrollToContact } from "@/components/web-develop/ui";
import { CheckList } from "@/components/seo/Sections";
import { Grid } from "@/components/wordpress-development/shapes";
import { BeforeAfter, DeskScene } from "./Art";

const heading = "text-3xl leading-[1.15] text-gray-900 sm:text-4xl xl:text-[2.75rem] xl:leading-[1.15]";
const red = "text-red-600";

export function Intro() {
  const line = <span aria-hidden="true" className="hidden h-[3px] w-[70px] shrink-0 rounded-full bg-red-400 lg:block" />;
  return (
    <section className="bg-white px-5 pb-16 pt-4 text-center sm:px-8 lg:pb-20">
      <div data-motion="title" className="flex items-center justify-center gap-12">
        {line}
        <h2 className="text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]">Modernize Your <span className={red}>Digital Presence</span></h2>
        {line}
      </div>
      <div data-motion="rise" className="mx-auto mt-7 max-w-[47rem] space-y-6 text-base leading-relaxed text-gray-600 md:text-lg">
        <p>
          Is your website feeling outdated or failing to convert? RankMantra specializes in comprehensive website redesigns
          that transform your existing site into a powerful marketing tool.
        </p>
        <p>
          We don&apos;t just change the look; we improve the performance, restructure the content for better flow, and ensure
          your site meets modern web standards for speed, security, and mobile responsiveness.
        </p>
      </div>
    </section>
  );
}

export function Includes() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAF7F5] to-white px-5 pb-16 pt-6 sm:px-8 lg:pb-20">
      <Grid />
      <div data-motion="split" className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[auto_1fr] lg:gap-16 xl:gap-24">
        <DeskScene />
        <div>
          <h2 className={heading}>What <span className={red}>Redesign Includes</span></h2>
          <CheckList items={["Modern design implementation", "Mobile responsiveness", "Performance optimization", "SEO improvement", "Content restructuring", "User experience enhancement", "Speed optimization"]} />
          <button type="button" onClick={scrollToContact} className={`mt-8 inline-flex items-center gap-2 text-lg font-bold text-red-600 hover:text-red-800 ${focusRing}`}>
            <span className="border-b-2 border-current pb-0.5">Schedule a Call</span> <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function Impact() {
  return (
    <section id="before-after" className="scroll-mt-20 bg-white px-5 pb-20 sm:px-8 sm:pb-24 lg:pb-32">
      <div data-motion="panel" className="relative mx-auto grid max-w-[82rem] items-center gap-12 overflow-hidden rounded-[36px] bg-gradient-to-br from-red-50 to-[#fdeaea] px-5 py-12 sm:px-10 lg:grid-cols-[1fr_auto] lg:gap-8 lg:px-12 lg:py-10 xl:pl-14 xl:pr-8">
        <Grid />
        <div className="relative">
          <h2 className={heading}>Before vs After<br /><span className={red}>The Redesign Impact</span></h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-600 md:text-lg">
            A strategic redesign can make your website faster, more user-friendly, and more effective at turning visitors into customers.
          </p>
          <CheckList items={["Fresh, modern & brand-aligned design", "Improved site speed & performance", "Clearer navigation & content structure", "Higher engagement & conversions"]} />
        </div>
        <div className="relative"><BeforeAfter /></div>
      </div>
    </section>
  );
}
