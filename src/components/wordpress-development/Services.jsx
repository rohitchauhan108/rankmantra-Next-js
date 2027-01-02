"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, CircleCheck, FileText, Palette, Plug, Search, ShoppingCart } from "lucide-react";
import { SiWordpress } from "react-icons/si";
import { photo } from "@/components/web-develop/Sections";
import { scrollToContact } from "@/components/web-develop/ui";
import { Clipped, Grid, Stage, onQuad, primaryButton, roundedPath } from "./shapes";

/* x, y: card centre in the 1120 × 440 fan. r: its turn. The logo sits at the centre of the turn. */
const services = [
  {
    id: "theme", Icon: Palette, tab: "Custom Theme Design", title: "Custom Theme", highlight: "Design", button: "Explore Theme Design",
    image: "photo-1561070791-2526d30994b5", x: 118, y: 196, r: -24,
    text: "Every business is unique, and your website should reflect that. We design themes that are on-brand and optimized for functionality.",
    points: ["Designed around your brand", "Responsive on every device", "Clean, minimalist or bold styles"],
  },
  {
    id: "content", Icon: FileText, tab: "Content Management Setup", title: "Content Management", highlight: "Setup", button: "Explore Content Setup",
    image: "photo-1432888498266-38ffec3eaf0a", x: 332, y: 128, r: -11,
    text: "Managing content should be simple and intuitive. We set up WordPress so you can update your site without technical knowledge.",
    points: ["User-friendly CMS setup", "Text, images & videos organized", "Easy to update and maintain"],
  },
  {
    id: "plugins", Icon: Plug, tab: "Plugin Integration", title: "Plugin", highlight: "Integration", button: "Explore Plugin Services",
    image: "photo-1551288049-bebda4e38f71", x: 560, y: 104, r: 0, zoom: true,
    text: "Extend your website's functionality with the right plugins — from performance and security to marketing and automation.",
    points: ["Right plugin selection", "Seamless integration", "Conflict-free & secure setup"],
  },
  {
    id: "store", Icon: ShoppingCart, tab: "E-Commerce Integration", title: "E-Commerce", highlight: "Integration", button: "Explore Store Services",
    image: "photo-1557821552-17105176677c", x: 788, y: 128, r: 11,
    text: "Sell products or services online with WooCommerce, from product listings and inventory to payment gateways and order tracking.",
    points: ["WooCommerce store setup", "Secure payment options", "Easy-to-use checkout"],
  },
  {
    id: "seo", Icon: Search, tab: "SEO Optimization & Launch", title: "SEO Optimization", highlight: "& Launch", button: "Explore SEO Services",
    image: "photo-1460925895917-afdab827c52f", x: 1002, y: 196, r: 24,
    text: "A beautiful website is only effective if it can be found. We build in on-page SEO during development, then test and launch.",
    points: ["Optimized metadata, images & URLs", "Mobile-friendly throughout", "Tested before launch"],
  },
];

const cardShape = [[0, 0], [212, 0], [194, 186], [18, 186]];

function Podium() {
  return (
    <div data-move="rise 200" aria-hidden="true" className="relative mx-auto mt-6 h-[190px] w-[290px] lg:absolute lg:left-[415px] lg:top-[250px] lg:mt-0">
      <svg viewBox="0 0 290 190" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="wp-disc"><stop stopColor="#f87171" /><stop offset="0.5" stopColor="#dc2626" /><stop offset="1" stopColor="#f87171" /></linearGradient>
          <radialGradient id="wp-disc-top"><stop stopColor="#fff" /><stop offset="0.5" stopColor="#fecaca" /><stop offset="1" stopColor="#ef4444" /></radialGradient>
          <filter id="wp-disc-shadow" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="12" /></filter>
        </defs>
        <ellipse cx="145" cy="172" rx="150" ry="18" fill="#7f1d1d" opacity="0.3" filter="url(#wp-disc-shadow)" />
        <path d="M0 132 V152 A145 32 0 0 0 290 152 V132Z" fill="url(#wp-disc)" />
        <ellipse cx="145" cy="132" rx="145" ry="32" fill="#f87171" />
        <path d="M22 126 V134 A123 25 0 0 0 268 134 V126Z" fill="#dc2626" />
        <ellipse cx="145" cy="126" rx="123" ry="25" fill="url(#wp-disc-top)" />
      </svg>
      <span className="absolute left-[75px] top-0 grid h-[140px] w-[140px] place-items-center rounded-full bg-gradient-to-b from-white to-red-100 text-[#2a0a0e] shadow-[0_8px_24px_rgba(127,29,29,0.3),inset_0_-8px_16px_rgba(220,38,38,0.15)]">
        <SiWordpress size={108} />
      </span>
    </div>
  );
}

/* Gradient ids carry the service id: a shared one would resolve to a hidden panel and not paint. */
function Tablet({ id, image, alt, zoom }) {
  return (
    <Stage width={660} height={460} className="mx-auto [--s:0.48] min-[420px]:[--s:0.56] sm:[--s:0.9] lg:[--s:0.8] xl:[--s:0.95]">
      <svg aria-hidden="true" viewBox="0 0 660 460" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`wp-slab-${id}`} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#fecaca" /><stop offset="1" stopColor="#f87171" /></linearGradient>
          <filter id={`wp-tablet-shadow-${id}`} x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="14" /></filter>
        </defs>
        <path d={roundedPath([[2, 242], [586, -14], [664, 304], [72, 462]], 62)} fill={`url(#wp-slab-${id})`} />
        <path d={roundedPath([[140, 110], [590, 84], [560, 424], [84, 384]], 20)} fill="#450a0a" opacity="0.5" filter={`url(#wp-tablet-shadow-${id})`} />
        <path d={roundedPath([[146, 92], [592, 62], [554, 404], [88, 368]], 18)} fill="#3f3a38" />
      </svg>
      <div className="absolute left-0 top-0 rounded-[18px] bg-[#0c0a09] p-3" style={onQuad(520, 360, [[150, 90], [588, 60], [550, 395], [90, 360]])}>
        <div className="relative h-full overflow-hidden rounded-[8px]">
          {/* zoom: the photo is of a screen, so crop to what is on it */}
          <Image src={photo(image)} alt={alt} fill sizes="660px" className={`object-cover ${zoom ? "origin-[46%_100%] scale-[1.24]" : ""}`} />
        </div>
      </div>
    </Stage>
  );
}

export default function Services() {
  const [active, setActive] = useState(2);
  const tabs = useRef([]);

  const onKeyDown = (e) => {
    const last = services.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="services" className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-white via-[#FAF7F5] to-white px-5 pb-32 pt-16 sm:px-8 lg:pb-44 lg:pt-20">
      <Grid />
      <svg aria-hidden="true" viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[420px] w-full">
        <defs><linearGradient id="wp-services-wave" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fee2e2" stopOpacity="0.5" /><stop offset="1" stopColor="#fee2e2" stopOpacity="0" /></linearGradient></defs>
        <path d="M0 110 C240 -40 480 20 640 110 C860 230 1180 260 1440 80 V400 H0Z" fill="url(#wp-services-wave)" />
      </svg>

      <div className="relative mx-auto max-w-7xl">
        <div data-motion="parts" className="text-center">
          <h2 data-move="rise 0" className="text-3xl leading-[1.1] text-gray-900 sm:text-4xl lg:text-5xl">Our <span className="text-red-600">Core Services</span></h2>
          <p data-move="rise 200" className="mx-auto mt-4 max-w-3xl text-base text-gray-600 md:text-lg">End-to-end WordPress solutions to build, optimize, and grow your online presence.</p>
        </div>

        <div data-motion="parts" className="relative mx-auto mt-10 lg:mt-14 lg:h-[440px] lg:w-[1120px] lg:origin-top lg:max-xl:-ml-20 lg:max-xl:scale-[0.84]">
          <svg data-move="fade 1500" aria-hidden="true" viewBox="0 0 1120 440" fill="none" className="absolute inset-0 hidden h-full w-full lg:block">
            <path d="M236 292 Q330 340 440 362 M884 292 Q790 340 680 362 M236 292 Q560 180 884 292" stroke="#f87171" strokeWidth="2" strokeDasharray="5 7" opacity="0.7" />
          </svg>
          <div data-motion="fan" role="tablist" aria-label="Core services" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:block">
            {services.map(({ id, Icon, tab, x, y, r }, i) => {
              const on = i === active;
              return (
                <button
                  key={id}
                  ref={(el) => { tabs.current[i] = el; }}
                  type="button"
                  role="tab"
                  id={`tab-${id}`}
                  aria-selected={on}
                  aria-controls={`panel-${id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  style={{ "--x": `${x - 106}px`, "--y": `${y - 93}px`, "--r": `${r}deg` }}
                  className={`group relative h-[150px] rounded-3xl transition-[filter] drop-shadow-[0_12px_14px_rgba(127,29,29,0.16)] hover:drop-shadow-[0_16px_18px_rgba(127,29,29,0.32)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:h-[186px] lg:w-[212px] lg:rotate-[var(--r)] ${on ? "z-10" : ""}`}
                >
                  {on && <span aria-hidden="true" className="absolute left-1/2 top-[calc(100%-2px)] hidden h-9 w-7 -translate-x-1/2 bg-red-800 [clip-path:polygon(0_0,100%_0,50%_100%)] lg:block" />}
                  <Clipped
                    id={`wp-card-${id}`} width={212} height={186} points={cardShape} radius={26}
                    className={`absolute inset-0 flex flex-col items-center justify-center gap-3 px-5 text-center font-bold leading-snug ${on ? "bg-gradient-to-b from-red-600 to-red-800 text-white" : "bg-white text-gray-900"}`}
                  >
                    <Icon size={42} strokeWidth={1.7} aria-hidden="true" className={on ? "text-white" : "text-red-600"} />
                    <span className="max-w-[8rem] text-sm sm:text-base">{tab}</span>
                  </Clipped>
                </button>
              );
            })}
          </div>
          <Podium />
        </div>

        {services.map((s, i) => (
          <div
            key={s.id}
            role="tabpanel"
            data-motion="split"
            id={`panel-${s.id}`}
            aria-labelledby={`tab-${s.id}`}
            hidden={i !== active}
            className={i === active ? "mt-12 grid items-center gap-12 lg:mt-4 lg:grid-cols-[1fr_auto] lg:max-xl:-mt-10" : undefined}
          >
            <div>
              <h3 className="text-3xl font-bold leading-[1.1] text-gray-900 sm:text-4xl lg:text-5xl">{s.title} <span className="text-red-600">{s.highlight}</span></h3>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-600 md:text-lg">{s.text}</p>
              <ul className="mt-7 space-y-4">
                {s.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 font-medium text-gray-800 md:text-lg">
                    <CircleCheck size={24} aria-hidden="true" className="shrink-0 fill-red-600 text-white" /> {point}
                  </li>
                ))}
              </ul>
              <button type="button" onClick={scrollToContact} className={`${primaryButton} mt-8 focus-visible:outline-red-600`}>
                {s.button} <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
            <Tablet id={s.id} image={s.image} alt={s.tab} zoom={s.zoom} />
          </div>
        ))}
      </div>
    </section>
  );
}
