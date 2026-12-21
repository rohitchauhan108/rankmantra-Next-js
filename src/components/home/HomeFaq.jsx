"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, MessageCircle } from "lucide-react";
import { Reveal, SectionHeading } from "./fx";

/* Taken from the FAQs page (src/components/faqs/Faquestions.jsx). */
const faqs = [
  {
    q: "What does RankMantra do?",
    a: "RankMantra is a digital marketing agency based in Dehradun, Uttarakhand. We help businesses get found and get enquiries online through search engine optimization (SEO), pay-per-click (PPC) advertising, social media marketing and web development.",
  },
  {
    q: "Why choose a Dehradun-based digital marketing agency?",
    a: "A local agency understands the Dehradun and Uttarakhand market, the way local customers search, and the competitors you are actually up against. You can also meet or call the team directly instead of working through a distant account manager.",
  },
  {
    q: "Which types of businesses do you work with?",
    a: "We work with businesses that want more visibility and leads online, such as local service providers, schools and institutes, hotels and tourism businesses, real estate, retail and e-commerce. If you are unsure whether we are the right fit, contact us and we will tell you honestly.",
  },
];

export default function HomeFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-24 px-6 secondary-font border-b border-orange-100">
      <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions?"
            highlight="We've Got Answers"
            lead="Can't find what you're looking for? Talk to us directly on WhatsApp."
          />
          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://wa.me/918979249912"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white shadow-[0_5px_0_#128C7E] transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <Link href="/faqs" className="inline-flex items-center font-semibold text-red-600 hover:text-red-700 underline underline-offset-4">
              See all FAQs
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.08}>
                <div
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-red-200 bg-gradient-to-br from-white to-red-50/60 shadow-[0_8px_0_#fee2e2,0_25px_40px_-20px_rgba(220,38,38,0.35)]"
                      : "border-gray-100 bg-white shadow-[0_4px_0_#f3ece8]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left"
                  >
                    <span className="flex items-center gap-4">
                      <span className="text-sm font-extrabold text-red-600">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-base sm:text-lg font-bold text-gray-900">{f.q}</span>
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? "rotate-45 bg-red-600 text-white" : "bg-red-50 text-red-600"
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-6 sm:pl-[3.75rem] text-gray-600 primary-font leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
