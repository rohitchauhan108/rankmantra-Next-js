"use client";

/* Leadership, Why us and FAQ sections of the About page.
   They borrow the portfolio pages' look: an oxblood stage with a receding
   floor grid, thick red slabs and raised keycap tiles. */

import { useState } from "react";
import Image from "next/image";
import { CalendarCheck, ChevronDown, Globe2, Languages, Layers, Search } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { Reveal, SectionHeading, TiltCard } from "@/components/home/fx";

/* ---------- Leadership ---------- */

const leaders = [
  { name: "Priyanka Anand", role: "CEO", img: "/team/priyanka-anand.jpg", linkedin: "https://www.linkedin.com/in/priyanka-anand-13a359b6/" },
  { name: "Abhishek Anand", role: "Co-Founder", img: "/our-team/1.webp", linkedin: "https://www.linkedin.com/in/abhishek-anand-47265815/" },
  { name: "Paras Arora", role: "Director", img: "/team/director.jpg", linkedin: "https://www.linkedin.com/in/paras-arora-7289253b/" },
];

export function Leadership() {
  return (
    <section
      className="relative overflow-hidden px-6 pb-28 pt-20 lg:pb-36 lg:pt-28"
      style={{ background: "radial-gradient(ellipse 75% 65% at 50% 55%, #5a141b 0%, #2a0a0e 55%, #1A0709 90%)" }}
    >
      {/* 10 x 10 white dot patterns in the top corners */}
      {[
        "left-6 top-7 lg:left-10 lg:top-9",
        "right-6 top-7 lg:right-10 lg:top-9",
      ].map((position) => (
        <div
          key={position}
          aria-hidden="true"
          className={`pointer-events-none absolute ${position} grid grid-cols-10 gap-2`}
        >
          {Array.from({ length: 100 }, (_, index) => (
            <span key={index} className="h-1 w-1 bg-white/50" />
          ))}
        </div>
      ))}

      {/* Floor grid running away from the viewer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] overflow-hidden" style={{ perspective: 600 }}>
        <div
          className="absolute -inset-x-1/2 bottom-[-40%] h-[160%] origin-bottom"
          style={{
            transform: "rotateX(72deg)",
            backgroundImage:
              "linear-gradient(rgba(254,202,202,0.38) 1px, transparent 1px), linear-gradient(90deg, rgba(254,202,202,0.38) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to top, black 10%, transparent 80%)",
            WebkitMaskImage: "linear-gradient(to top, black 10%, transparent 80%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          dark
          eyebrow="Our Team"
          title="Meet our" highlight="leadership"
          lead="The people behind RankMantra, guiding the strategy and growth of every client since 2015."
        />

        <ul className="mx-auto mt-16 grid max-w-sm gap-14 md:max-w-none md:grid-cols-3 md:gap-6 lg:gap-10">
          {leaders.map(({ name, role, img, linkedin }, i) => (
            <li key={name}>
              <Reveal delay={i * 0.12} y={60}>
                <TiltCard max={7} className="rounded-[28px]">
                  <div className="rounded-[28px] bg-gradient-to-b from-red-500 to-red-700 p-2 shadow-[0_12px_0_#7f1d1d,0_50px_50px_-20px_rgba(0,0,0,0.85)]">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[21px] bg-[#2a0a0e]">
                      <Image src={img} alt={name} fill sizes="(min-width: 768px) 33vw, 384px" className="object-cover object-top" />
                    </div>
                    <div className="flex items-center justify-between gap-3 px-3 pb-3 pt-4 lg:px-4">
                      <div>
                        <h3 className="text-xl font-bold leading-tight text-white lg:text-2xl">{name}</h3>
                        <p className="mt-1 text-base text-red-100">{role}</p>
                      </div>
                      <a
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${name}'s LinkedIn profile`}
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-red-700 shadow-[0_4px_0_#7f1d1d] transition hover:translate-y-0.5 hover:shadow-[0_2px_0_#7f1d1d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        <FaLinkedinIn size={20} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Why us ---------- */

const reasons = [
  { text: "More than ten years of work, since 2015", Icon: CalendarCheck },
  { text: "Website and marketing handled by one team", Icon: Layers },
  { text: "Experience with clients in India and overseas", Icon: Globe2 },
  { text: "Support in English and Hindi", Icon: Languages },
];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-[#FAF7F5] px-6 py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundImage: "radial-gradient(#dcc5ba 2px, transparent 2px)", backgroundSize: "26px 26px" }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
        <Reveal className="h-full">
          <div className="relative flex h-full flex-col overflow-hidden rounded-[36px] bg-gradient-to-br from-red-600 to-red-800 p-3 shadow-[0_14px_0_#7f1d1d,0_50px_80px_-30px_rgba(127,29,29,0.7)] sm:p-4">
            {/* Ripples spreading from the corner */}
            {[220, 400, 580, 760].map((size) => (
              <span
                key={size}
                aria-hidden="true"
                className="absolute right-0 top-0 -translate-y-1/2 translate-x-1/2 rounded-full border-[28px] border-white/[0.09]"
                style={{ width: size, height: size }}
              />
            ))}
            <div className="relative aspect-[3/2] overflow-hidden rounded-[26px] bg-red-900 shadow-[0_8px_0_#7f1d1d] lg:aspect-auto lg:min-h-[320px] lg:flex-1">
              <Image
                src="/images/g4.webp"
                alt="The RankMantra team standing together in the office"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover object-[50%_70%]"
              />
            </div>
            <div className="relative px-5 pb-6 pt-9 sm:px-8 sm:pb-8 [&_span]:text-white [&_span>span]:bg-white">
              <SectionHeading dark align="left" eyebrow="Why Us" title="Why businesses" highlight="choose RankMantra" />
            </div>
          </div>
        </Reveal>

        <ul className="grid gap-6 sm:grid-cols-2">
          {reasons.map(({ text, Icon }, i) => (
            <li key={text} className={i % 2 ? "sm:translate-y-8" : ""}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="group flex h-full flex-col justify-between gap-10 rounded-[28px] border border-[#eadfd9] bg-white p-7 shadow-[0_10px_0_#eadfd9] transition duration-200 hover:translate-y-1 hover:shadow-[0_6px_0_#fecaca]">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-red-700 text-white shadow-[0_6px_0_#7f1d1d] transition-transform duration-200 group-hover:-rotate-6">
                    <Icon size={30} aria-hidden="true" />
                  </span>
                  <p className="text-xl font-bold leading-snug text-gray-900">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      {/* Room for the lowered right-hand tiles */}
      <div aria-hidden="true" className="hidden h-8 sm:block" />
    </section>
  );
}

/* ---------- FAQ ---------- */

const faqs = [
  { q: "Where is RankMantra located?", a: "Our office is at Shyam Tower, Shimla Bypass Road, Dehradun 248171." },
  { q: "Since when has RankMantra been working?", a: "Since 2015." },
  { q: "Do you work with clients outside India?", a: "Yes. We serve brands in India and overseas." },
  { q: "Which services do you offer?", a: "Website design and development, SEO, social media marketing, PPC, link building and web hosting." },
];

/* Each question is a search bar; opening it drops the answer underneath. */
export function AboutFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative overflow-hidden border-b border-orange-100 bg-white px-6 py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(#f3cdc9 1px, transparent 1px), linear-gradient(90deg, #f3cdc9 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 75% 80% at 15% 50%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 80% at 15% 50%, black, transparent)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionHeading align="left" eyebrow="FAQs" title="Frequently asked" highlight="questions" />
          {/* Magnifier with a question in its lens */}
          <svg aria-hidden="true" viewBox="0 0 260 260" className="mt-10 hidden w-64 -rotate-6 lg:block">
            <g transform="translate(0 8)">
              <circle cx="108" cy="108" r="84" fill="none" stroke="#7f1d1d" strokeWidth="24" />
              <path d="M172 172l56 56" stroke="#7f1d1d" strokeWidth="34" strokeLinecap="round" />
            </g>
            <path d="M172 172l56 56" stroke="#b91c1c" strokeWidth="34" strokeLinecap="round" />
            <circle cx="108" cy="108" r="84" fill="#fff5f4" stroke="#dc2626" strokeWidth="24" />
            <text x="108" y="146" textAnchor="middle" fontSize="108" fontWeight="800" fill="#dc2626">?</text>
          </svg>
        </div>

        <ul className="space-y-5 lg:col-span-7">
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <li key={q}>
                <Reveal delay={i * 0.08}>
                  <div
                    className={`rounded-[32px] border-2 bg-white transition-all duration-300 ${
                      isOpen ? "border-red-600 shadow-[0_8px_0_#fecaca]" : "border-[#eadfd9] shadow-[0_6px_0_#eadfd9] hover:border-red-300"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`about-faq-${i}`}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="flex w-full items-center gap-4 rounded-[30px] py-3 pl-5 pr-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 sm:pl-6"
                      >
                        <Search size={22} aria-hidden="true" className={`shrink-0 ${isOpen ? "text-red-600" : "text-gray-400"}`} />
                        <span className="flex-1 text-lg font-bold leading-snug text-gray-900 sm:text-xl">{q}</span>
                        <span
                          aria-hidden="true"
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                            isOpen ? "rotate-180 bg-red-600 text-white" : "bg-red-50 text-red-600"
                          }`}
                        >
                          <ChevronDown size={20} />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`about-faq-${i}`}
                      className={`grid transition-all duration-300 ${isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="primary-font pb-6 pl-5 pr-6 text-lg leading-relaxed text-gray-600 sm:pl-[3.9rem]">{a}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
