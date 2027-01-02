"use client";

import Image from "next/image";
import { PinnedHero } from "@/components/web-develop/Hero";
import { PageBlocks } from "@/components/web-develop/ExplodedSite";

/* Back to front: the page outline, its colours, then the page's own photo. */
const layers = [
  { className: "bg-red-800/70", content: <PageBlocks plan /> },
  { className: "bg-white", content: <PageBlocks /> },
  {
    className: "bg-[#1A0709]",
    content: (
      <Image
        src="https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1172&auto=format&fit=crop"
        alt="Website Designing Hero"
        fill
        priority
        sizes="540px"
        className="object-cover"
      />
    ),
  },
];

export default function Hero() {
  return (
    <PinnedHero
      eyebrow="Leading Digital Agency"
      title="Website" highlight="Designing"
      lead="Rank mantra is one of the leading digital agency and you can hire us for create website design, digital marketing and website application development."
      layers={layers}
    />
  );
}
