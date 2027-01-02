"use client";

/* Hero visual: a real client website (dadi-industries.com) that comes apart into
   the four layers it was built from as the page scrolls. `progress` comes from the hero:
   0 = the finished site, facing the visitor; 1 = tilted and fully pulled apart. */

import Image from "next/image";
import opening from "@/components/ui/SectionMotion.module.css";
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";

const W = 480;
const H = 300;
const GAP = 122;

/* The same page drawn twice: as an outline (plan) and as flat colour (design). */
export function PageBlocks({ plan }) {
  const line = { fill: "none", stroke: "#fff", strokeWidth: 1.5, strokeDasharray: "5 4" };
  const b = (fill) => (plan ? line : { fill });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect x="0.75" y="0.75" width={W - 1.5} height="17" {...b("#14532d")} />
      {[22, 58, 94, 130, 166].map((x) => <rect key={x} x={x} y="30" width="26" height="7" rx="3.5" {...b("#a8b5ab")} />)}
      <circle cx="292" cy="34" r="13" {...b("#d9a441")} />
      <rect x="424" y="26" width="32" height="15" rx="7.5" {...b("#14532d")} />
      <rect x="0.75" y="52" width={W - 1.5} height="208" {...b("#1f5a37")} />
      <rect x="24" y="82" width="72" height="12" rx="6" {...b("#d9a441")} />
      <rect x="24" y="106" width="212" height="20" rx="3" {...b("#fff")} />
      <rect x="24" y="134" width="236" height="20" rx="3" {...b("#fff")} />
      <rect x="24" y="168" width="220" height="8" rx="4" {...b("#8fb39c")} />
      <rect x="24" y="182" width="150" height="8" rx="4" {...b("#8fb39c")} />
      <rect x="24" y="208" width="94" height="24" rx="12" {...b("#d9a441")} />
      <rect x="126" y="208" width="94" height="24" rx="12" {...b("#2f7a4d")} />
      <rect x="344" y="52" width="135" height="104" {...b("#e8c987")} />
      <rect x="344" y="156" width="135" height="104" {...b("#c98f3c")} />
      <rect x="0.75" y="260" width={W - 1.5} height="17" {...b("#14532d")} />
      {plan && <path d="M344 52l135 104M479 52L344 156M344 156l135 104M479 156L344 260" stroke="#fff" strokeOpacity=".55" />}
      {plan && <rect x="0.75" y="0.75" width={W - 1.5} height={H - 1.5} fill="none" stroke="#fff" strokeWidth="1.5" />}
    </svg>
  );
}

const CODE = [
  ["<header>"],
  ["  <nav>", "Home  Shop  Our story", "</nav>"],
  ["</header>"],
  ["<main>"],
  ["  <h1>", "Sun-cured Kacchi Kairi", "</h1>"],
  ["  <p>", "Slow-cured under mountain sun", "</p>"],
  ["  <a href=\"/shop\">", "Shop mango & chilli", "</a>"],
  ["  <img alt=\"", "Mango pickle in a bowl", "\" />"],
  ["</main>"],
];

const LAYERS = [
  { name: "Plan", className: "bg-red-800/70", content: <PageBlocks plan /> },
  { name: "Design", className: "bg-white", content: <PageBlocks /> },
  {
    name: "Code",
    className: "bg-[#1A0709]",
    content: (
      <pre aria-hidden="true" className="absolute inset-0 flex flex-col justify-between overflow-hidden px-6 py-5 text-[14px] leading-none text-red-300">
        {CODE.map(([open, text, close]) => (
          <span key={open + text}>{open}<b className="font-semibold text-white">{text}</b>{close}</span>
        ))}
      </pre>
    ),
  },
  {
    name: "Live site",
    className: "bg-[#14532d]",
    content: (
      <Image src="/our-work/web/live/dadi-industries.jpeg" alt="Dadi Industries pickle store home page" fill priority sizes="480px" className="object-cover object-top" />
    ),
  },
];

/* On load the back two layers slide out to either side and back. */
const peeks = ["-110px 26px", "110px -26px"];

function Plane({ layer, offset, spread, peek }) {
  /* 2px apart when closed, so stacked planes never flicker through each other. */
  const z = useTransform(spread, (v) => offset * (2 + (GAP - 2) * v));
  const label = useTransform(spread, [0.75, 0.95], [0, 1]);
  return (
    <motion.div style={{ z, transformStyle: "preserve-3d" }} className="absolute inset-0">
      <div style={{ "--from": peek }} className={`${peek ? opening.peek : ""} absolute inset-0 overflow-hidden rounded-lg shadow-[-14px_18px_34px_rgba(69,10,10,0.4)] ${layer.className}`}>{layer.content}</div>
      {layer.name && (
        <motion.span
          style={{ opacity: label }}
          className="absolute bottom-1 left-full ml-3 whitespace-nowrap text-[22px] font-bold leading-none text-white"
        >
          {layer.name}
        </motion.span>
      )}
    </motion.div>
  );
}

/* `layers` run from back to front. A layer without a name gets no label. */
export default function ExplodedSite({ progress, layers = LAYERS }) {
  const reduce = useReducedMotion();
  const eased = useSpring(progress, { stiffness: 160, damping: 28 });
  const spread = reduce ? progress : eased;

  const rotateX = useTransform(spread, [0, 1], [0, 58]);
  const rotateZ = useTransform(spread, [0, 1], [0, -36]);
  const scale = useTransform(spread, [0, 1], [1.12, 0.86]);

  return (
    <div className={`${opening.center} mx-auto w-full max-w-[600px]`}>
      <div className="relative h-[350px] sm:h-[540px]">
        <div className="absolute left-1/2 top-1/2 [transform:translate(-50%,-50%)_scale(0.6)] sm:[transform:translate(-50%,-50%)] lg:[transform:translate(-50%,-50%)_scale(0.82)] xl:[transform:translate(-50%,-50%)]" style={{ width: W, height: H }}>
          <motion.div style={{ rotateX, rotateZ, scale, transformStyle: "preserve-3d" }} className="relative h-full w-full">
            {layers.map((layer, i) => <Plane key={i} layer={layer} offset={i - (layers.length - 1) / 2} spread={spread} peek={peeks[i]} />)}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
