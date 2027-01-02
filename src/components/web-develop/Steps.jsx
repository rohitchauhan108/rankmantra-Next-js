"use client";

import Image from "next/image";
import { Heading, scrollToContact } from "./ui";

const steps = [
  { title: "Schedule a call", text: "Get in touch with us! You're only a phone call away from improving your company's exposure.", img: "/assets/call.jpg", btn: "Schedule now" },
  { title: "Get your plan", text: "Browse through everything we have to offer and choose the option that's right for you!", img: "/assets/plan.jpg", btn: "Get plan" },
  { title: "Win online", text: "Take charge of all search engines and business listings with our all-in-one marketing solutions!", img: "/assets/win.jpg", btn: "Start winning" },
];

export default function Steps({ title = "3-Steps to Make Your Business", highlight = "an Online Powerhouse", items = steps }) {
  return (
    <section className="relative overflow-hidden bg-[#2a0a0e] px-5 py-20 sm:px-8 lg:py-28">
      <div className="relative mx-auto max-w-7xl">
        <div data-motion="rise"><Heading dark title={title} highlight={highlight} /></div>
        <ol data-motion="row" className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {items.map((s, i) => (
            <li key={s.title} className="relative flex flex-col">
              {i < items.length - 1 && <span data-link aria-hidden="true" className="absolute left-20 right-[-2rem] top-10 hidden h-[3px] bg-red-600 md:block" />}
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-red-600 text-3xl font-bold text-white shadow-[0_7px_0_#7f1d1d]">{i + 1}</span>
              <div className="mt-8 flex items-center gap-4">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white">
                  <Image src={s.img} alt="" fill sizes="56px" className="object-cover" />
                </span>
                <h3 className="text-2xl font-bold text-white">{s.title}</h3>
              </div>
              <p className="mt-4 max-w-sm flex-1 leading-relaxed text-red-100/80">{s.text}</p>
              <button
                type="button"
                onClick={scrollToContact}
                className="mt-6 self-start rounded-full border-2 border-white/35 px-6 py-3 font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {s.btn}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
