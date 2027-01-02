"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, PenTool, Rocket, Target } from "lucide-react";
import { photo } from "@/components/web-develop/Sections";
import { Clipped, roundedPath } from "./shapes";

const phases = [
  {
    title: "Discovery & Planning",
    text: "We start by understanding your business, audience, and goals to create a clear, results-driven roadmap for your WordPress project.",
    image: "photo-1499951360447-b19be8fe80f5",
    Icon: Target,
  },
  {
    title: "Design & Development",
    text: "We design a custom theme that fits your brand, then build it to adapt seamlessly to desktop, tablet, and mobile devices.",
    image: "photo-1498050108023-c5249f4df085",
    Icon: PenTool,
  },
  {
    title: "SEO Optimization & Launch",
    text: "We optimize metadata, headings, images, and URLs, test everything thoroughly, and launch a site that is ready to be found.",
    image: "photo-1460925895917-afdab827c52f",
    Icon: Rocket,
  },
];

const photoShape = [[188, -10], [540, 48], [398, 468], [-22, 292]];

export default function Phases() {
  const [active, setActive] = useState(0);
  const { title, text, image, Icon } = phases[active];

  return (
    <section aria-label="Project phases" className="relative bg-white px-5 pb-16 sm:px-8 lg:pb-20">
      <div data-motion="parts" className="relative mx-auto max-w-6xl lg:aspect-[1065/450]">
        {/* Red panel: a slanted shape on wide screens, a plain card on small ones */}
        <svg aria-hidden="true" viewBox="0 0 1065 450" className="absolute inset-0 hidden h-full w-full overflow-visible drop-shadow-[0_24px_30px_rgba(127,29,29,0.28)] lg:block">
          <defs>
            <linearGradient id="wp-panel" x1="0.9" y1="0" x2="0.2" y2="1"><stop stopColor="#c81e1e" /><stop offset="1" stopColor="#7f1d1d" /></linearGradient>
          </defs>
          <path data-move="openLeft 700" d={roundedPath([[33, 76], [170, 76], [150, 330], [44, 220]], 44)} fill="#dc2626" />
          <path data-move="openRight 450" d={roundedPath([[500, 52], [1066, 52], [1066, 428], [360, 396]], 48)} fill="url(#wp-panel)" />
        </svg>

        <div data-move="rise 0" className="relative mx-auto aspect-[530/450] w-full max-w-[530px] drop-shadow-[0_18px_22px_rgba(22,17,16,0.25)] lg:absolute lg:left-0 lg:top-0 lg:mx-0 lg:h-full lg:w-auto lg:max-w-none">
          <svg aria-hidden="true" viewBox="0 0 530 450" className="absolute inset-0 h-full w-full translate-x-[1.5%] overflow-visible">
            <path d={roundedPath(photoShape, 74)} fill="#fff" />
          </svg>
          <Clipped id="wp-phase-photo" width={530} height={450} points={photoShape} radius={74} className="absolute inset-0">
            <Image src={photo(image)} alt={title} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </Clipped>
        </div>

        <div
          aria-live="polite"
          data-move="openRight 600"
          className="relative -mt-10 overflow-hidden rounded-[32px] bg-gradient-to-bl from-[#c81e1e] to-[#7f1d1d] px-6 pb-9 pt-16 text-white sm:px-10 lg:absolute lg:bottom-[5%] lg:left-[54.5%] lg:right-[3%] lg:top-[12%] lg:mt-0 lg:flex lg:flex-col lg:items-start lg:justify-center lg:rounded-none lg:bg-none lg:p-0"
        >
          <p className="inline-block rounded-full bg-red-600 px-4 py-1.5 text-sm font-semibold">Phase 0{active + 1}</p>
          <h2 className="mt-4 text-2xl leading-tight text-white sm:text-3xl xl:text-4xl">{title}</h2>
          <p className="mt-4 max-w-md leading-relaxed text-red-50 xl:text-lg">{text}</p>
          <a
            href="#services"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-gray-900 shadow-[0_5px_0_#5f1212] transition hover:translate-y-0.5 hover:shadow-[0_3px_0_#5f1212] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Learn More <ArrowRight size={18} aria-hidden="true" className="text-red-600" />
          </a>
          <Icon aria-hidden="true" strokeWidth={1.5} className="pointer-events-none absolute bottom-5 right-5 h-20 w-20 text-white/20 lg:h-24 lg:w-24" />
        </div>
      </div>

      <div data-motion="rise" className="mt-8 flex justify-center">
        {phases.map((p, i) => (
          <button
            key={p.title}
            type="button"
            aria-label={`Phase ${i + 1}: ${p.title}`}
            aria-current={i === active ? "step" : undefined}
            onClick={() => setActive(i)}
            className="group grid h-9 w-9 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600"
          >
            <span className={`h-4 w-4 rounded-full border-2 transition-colors ${i === active ? "border-red-600 bg-red-600" : "border-gray-400 group-hover:border-red-600"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
