"use client";

import Image from "next/image";
import { FaBolt, FaHeadset, FaLayerGroup, FaTrophy } from "react-icons/fa6";
import { CheckList } from "@/components/seo/Sections";
import { photo } from "@/components/web-develop/Sections";
import { Grid, Stage, roundedPath } from "@/components/wordpress-development/shapes";
import { DeskLaptop } from "./Art";

const red = "text-red-600";

const steps = [
  {
    title: ["Initial", "Consultation"],
    text: "We start by understanding your business needs, objectives, and target audience to plan the right Wix solution.",
    points: ["Discuss requirements & goals", "Suggest the best Wix approach"],
    image: "photo-1552664730-d307ca884978", alt: "A team planning a project with sticky notes on a wall",
  },
  {
    title: ["Custom", "Design"],
    text: "We create a modern, visually appealing, and brand-focused Wix design that reflects your business and engages your audience.",
    points: ["Unique, brand-aligned layout", "Modern & user-friendly design"],
    image: "photo-1545235617-9465d2a55698", alt: "Checking a mobile design on a phone beside a laptop",
  },
  {
    title: ["Content", "Setup"],
    text: "We structure and set up your website content — including text, images, and key sections — to deliver a clear and compelling message.",
    points: ["Content creation & structuring", "SEO-friendly page setup"],
    image: "photo-1432888498266-38ffec3eaf0a", alt: "Marking up page sketches on a desk",
  },
  {
    title: ["App", "Integration"],
    text: "Enhance your Wix website with powerful integrations like booking, payments, forms, marketing tools, and more, based on your business needs.",
    points: ["Third-party app setup", "Seamless functionality integration"],
    scene: "apps",
  },
  {
    title: ["SEO", "Optimization"],
    text: "We optimize your Wix website for better search visibility, faster performance, and a stronger online presence.",
    points: ["On-page SEO setup", "Speed & performance improvements"],
    scene: "growth",
  },
  {
    title: ["Launch &", "Support"],
    text: "We thoroughly test your website, launch it live, and provide ongoing support to keep it running smoothly and effectively.",
    points: ["Testing & final launch", "Ongoing support & maintenance"],
    scene: "launch",
  },
];

/* A rounded picture with a pink shape showing behind its outer corner. */
function Picture({ image, alt, scene, flip }) {
  return (
    <Stage width={540} height={312} className="mx-auto [--s:0.6] min-[420px]:[--s:0.68] sm:[--s:1] lg:[--s:0.78] xl:[--s:1]">
      <svg aria-hidden="true" viewBox="0 0 540 312" className={`absolute inset-0 h-full w-full overflow-visible ${flip ? "-scale-x-100" : ""}`}>
        <path d={roundedPath([[-40, -18], [480, 10], [440, 280], [10, 276]], 70)} fill="#fecaca" />
      </svg>
      <div className="absolute inset-0 overflow-hidden rounded-[40px] bg-[#cdb8ac] shadow-[0_18px_32px_-8px_rgba(69,10,10,0.3)]">
        {image ? <Image src={photo(image)} alt={alt} fill sizes="540px" className="object-cover" /> : <DeskLaptop scene={scene} />}
      </div>
    </Stage>
  );
}

export function Process() {
  const line = <span aria-hidden="true" className="hidden h-[3px] w-[90px] shrink-0 rounded-full bg-red-300 xl:block" />;
  return (
    <section className="relative overflow-hidden bg-white px-5 pb-24 pt-2 sm:px-8 lg:pb-36">
      <Grid />
      <div className="relative">
        <div data-motion="title" className="flex items-center justify-center gap-9">
          {line}
          <h2 className="text-center text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]">Our Complete <span className={red}>Wix Development</span> Process</h2>
          {line}
        </div>
        <p data-motion="rise" className="mx-auto mt-5 max-w-3xl text-center text-base leading-relaxed text-gray-600 md:text-lg">
          A streamlined, end-to-end approach to build a powerful Wix website for your business.
        </p>

        <ol className="mx-auto mt-14 max-w-7xl space-y-16 lg:mt-16 lg:space-y-12">
          {steps.map(({ title, text, points, ...picture }, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={title[1]} data-motion="split" className="relative mx-auto grid max-w-[540px] gap-8 lg:max-w-none lg:grid-cols-[1fr_58px_1fr] lg:gap-8 xl:gap-10">
                <div className={flip ? "lg:order-3" : ""}><Picture {...picture} flip={flip} /></div>
                <div className="absolute -left-1 -top-5 z-10 lg:relative lg:left-0 lg:top-0 lg:order-2">
                  {i < steps.length - 1 && <span aria-hidden="true" className="absolute -bottom-[60px] left-1/2 top-8 hidden w-[3px] -translate-x-1/2 bg-red-200 lg:block" />}
                  <span className="relative grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-xl font-bold text-white shadow-[0_4px_0_#7f1d1d] lg:mt-2 lg:h-[58px] lg:w-[58px] lg:text-2xl">{i + 1}</span>
                </div>
                <div className={`lg:pt-2 ${flip ? "lg:order-1 lg:pl-6" : "lg:order-3"}`}>
                  <h3 className="text-3xl font-bold leading-[1.15] text-gray-900 sm:text-4xl lg:text-3xl xl:text-[2.6rem] xl:leading-[1.15]">{title[0]} <span className={red}>{title[1]}</span></h3>
                  <p className="mt-4 max-w-[32rem] text-base leading-relaxed text-gray-600 xl:text-lg xl:leading-relaxed">{text}</p>
                  <CheckList items={points} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

const reasons = [
  { Icon: FaTrophy, label: ["Expert Wix", "Developers"] },
  { Icon: FaLayerGroup, label: ["Fully", "Customized Solutions"] },
  { Icon: FaBolt, label: ["Quick", "Turnaround"] },
  { Icon: FaHeadset, label: ["Ongoing", "Support"] },
];

/* Shared with the Shopify page. `redEdges` adds red waves behind the dark ones.
   Pulled up over the section before it, so the wavy top edge has something to cut into. */
export function WhyBand({ product = "Wix", items = reasons, redEdges = false }) {
  const wave = "absolute inset-x-0 h-[40px] w-full sm:h-[56px] lg:h-[70px]";
  return (
    <section data-motion="why" className="relative -mt-[40px] text-white sm:-mt-[56px] lg:-mt-[70px]">
      <svg aria-hidden="true" viewBox="0 0 1440 70" preserveAspectRatio="none" className={`${wave} top-0`}>
        {redEdges && <path d="M0 0 C70 18 150 28 320 38 V71 H0Z M1180 52 C1290 50 1380 26 1440 2 V71 H1140Z" fill="#dc2626" />}
        <path d="M0 2 C70 30 150 40 250 38 C400 34 500 14 660 14 C860 14 1020 34 1160 52 C1290 66 1380 48 1440 24 V71 H0Z" fill="#161110" />
      </svg>
      <div className="pt-[39px] sm:pt-[55px] lg:pt-[69px]">
        <div className="relative bg-[#161110] px-5 pb-24 pt-4 sm:px-8 sm:pb-28 lg:pb-32 lg:pt-0">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <Grid dark />
            <span className="absolute -left-64 top-32 h-72 w-96 rounded-full bg-red-600/60 blur-3xl" />
            <span className="absolute -bottom-32 -right-48 h-80 w-[30rem] rounded-full bg-red-600/60 blur-3xl" />
          </div>
          <div className="relative mx-auto max-w-7xl">
            <h2 className="text-center text-3xl leading-[1.2] text-white sm:text-4xl lg:text-5xl lg:leading-[1.2]">Why Choose <span className="text-red-500">RankMantra</span> for {product}?</h2>
            <ul className="mt-10 grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-red-900">
              {items.map(({ Icon, label }) => (
                <li key={label[0]} className="flex flex-col items-center px-2 text-center lg:py-1">
                  <Icon aria-hidden="true" className="h-11 w-11 text-red-500" />
                  <span className="mt-5 font-bold leading-snug sm:text-lg sm:leading-snug">{label[0]} <br />{label[1]}</span>
                </li>
              ))}
            </ul>
          </div>
          <svg aria-hidden="true" viewBox="0 0 1440 70" preserveAspectRatio="none" className={`${wave} -bottom-px`}>
            {redEdges && <path d="M0 28 C70 8 150 0 320 18 V71 H0Z M1180 44 C1290 40 1380 20 1440 1 V71 H1140Z" fill="#dc2626" />}
            <path d="M0 48 C70 20 130 10 210 12 C340 16 440 34 560 34 C700 34 800 22 920 24 C1060 28 1140 44 1260 44 C1340 42 1400 26 1440 12 V71 H0Z" fill="#fff" />
          </svg>
        </div>
      </div>
    </section>
  );
}
