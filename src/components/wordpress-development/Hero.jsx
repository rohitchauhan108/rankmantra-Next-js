"use client";

import Image from "next/image";
import { SiWordpress } from "react-icons/si";
import { PinnedHero } from "@/components/web-develop/Hero";
import { PageBlocks } from "@/components/web-develop/ExplodedSite";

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

/* Back to front: the page outline, WordPress, then the page being edited in it. */
const layers = [
  { className: "bg-red-800/70", content: <PageBlocks plan /> },
  {
    className: "bg-white",
    content: <Image src="/our-work/tools/wordpress.png" alt="WordPress" fill priority sizes="480px" className="object-contain p-6" />,
  },
  { className: "bg-white", content: <WordPressEditor /> },
];

export default function Hero() {
  return (
    <PinnedHero
      eyebrow="Expert WP Solutions"
      title="WordPress" highlight="Development"
      lead="Building high-performance, secure, and scalable digital experiences powered by the world's most popular CMS."
      layers={layers}
    />
  );
}
