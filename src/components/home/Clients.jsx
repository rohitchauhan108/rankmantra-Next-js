"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import Image from "next/image";
import { SectionHeading } from "./fx";

/* 27 logos in /public/client-logo, three rows of nine. */
const clients = Array.from({ length: 27 }, (_, i) => ({
  name: `Client ${i + 1}`,
  img: `/client-logo/${i + 1}.webp`,
}));

const rows = [
  { items: clients.slice(0, 9), direction: "left", speed: 35 },
  { items: clients.slice(9, 18), direction: "right", speed: 30 },
  { items: clients.slice(18), direction: "left", speed: 40 },
];

const Clients = () => (
  <div className="secondary-font">
    <div className="px-6">
      <SectionHeading
        eyebrow="Our Trusted Clients"
        title="Collaborating With"
        highlight="Top Brands"
        lead="From local Dehradun businesses to brands across India and abroad, trusted by over 150+ major companies."
      />
    </div>

    <div className="mt-12">
      <div>
        {rows.map((row, i) => (
          <Marquee
            key={i}
            direction={row.direction}
            speed={row.speed}
            pauseOnHover
            autoFill
            gradient
            gradientColor="#F7F3F1"
            gradientWidth={80}
          >
            {row.items.map((client) => (
              <div
                key={client.img}
                className="mx-3 sm:mx-4 my-3 flex h-28 w-48 sm:h-36 sm:w-64 items-center justify-center rounded-[28px] bg-white px-8 py-6 sm:px-11 sm:py-8 shadow-[0_6px_0_#eadfd9,0_18px_30px_-12px_rgba(122,105,96,0.3)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_0_#fecaca,0_24px_40px_-14px_rgba(220,38,38,0.35)]"
              >
                <Image
                  src={client.img}
                  alt={client.name}
                  width={400}
                  height={240}
                  quality={95}
                  sizes="(min-width: 640px) 256px, 192px"
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </Marquee>
        ))}
      </div>
    </div>
  </div>
);

export default Clients;
