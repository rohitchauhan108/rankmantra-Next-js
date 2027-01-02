"use client";

/* The Social Media page's contact section: a stamp made from a post, beside the envelope form. */

import Image from "next/image";
import EnvelopeForm, { PHONE } from "@/components/ui/EnvelopeForm";
import { Heading, focusRing } from "@/components/web-develop/ui";
import { STAMP_POST } from "./posts";

const SERVICES = [
  { value: "web-development", label: "Website development" },
  { value: "seo", label: "SEO" },
  { value: "digital-marketing", label: "Social media" },
  { value: "ui-ux-design", label: "Meta / Google Ads" },
];

const inlineLink = `font-bold text-red-700 underline decoration-red-300 decoration-2 underline-offset-4 transition hover:decoration-red-700 ${focusRing}`;

/* Half-circles bitten out of the edge every 20px, so the stamp's sides must be multiples of 20. */
const PERFORATION =
  "radial-gradient(circle 6px, transparent 96%, #000) -10px -10px / 20px 20px, linear-gradient(#000 0 0) center / calc(100% - 12px) calc(100% - 12px) no-repeat";

function Stamp() {
  return (
    <div className="hidden w-fit shrink-0 -rotate-[4deg] md:block lg:mt-12" style={{ filter: "drop-shadow(0 14px 18px rgba(90,15,15,0.28))" }}>
      <div className="h-[200px] w-[200px] bg-white p-4 lg:h-[280px] lg:w-[280px] lg:p-5" style={{ mask: PERFORATION, WebkitMask: PERFORATION }}>
        <div className="relative h-full w-full">
          <Image src={STAMP_POST.src} alt={STAMP_POST.alt} fill sizes="240px" className="object-cover" />
        </div>
      </div>
    </div>
  );
}

export default function EnvelopeContact() {
  return (
    <section id="contact" className="scroll-mt-16 overflow-hidden bg-[#FDE4E0] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="flex items-center justify-between gap-12 lg:block lg:pt-10">
          <Heading title="Ready to grow your" highlight="brand on social media?">
            Tell us about your business and we will recommend the right plan. You can also call{" "}
            <a href="tel:+918979249912" className={`whitespace-nowrap ${inlineLink}`}>{PHONE}</a> or email{" "}
            <a href="mailto:info@rankmantra.com" className={inlineLink}>info@rankmantra.com</a>.
          </Heading>
          <Stamp />
        </div>

        <EnvelopeForm
          services={SERVICES}
          defaultService="digital-marketing"
          placeholder="Tell us about your business, the networks you use now and the best time to call."
        />
      </div>
    </section>
  );
}
