"use client";

import { Bell, CalendarCheck, ChartNoAxesColumnIncreasing, CircleCheck, ClipboardList, Monitor, Rocket, Target, TrendingUp, Zap } from "lucide-react";
import { Grid } from "@/components/wordpress-development/shapes";
import { ApiChip, KeywordKeys, SerpWindow, SpeedLaptop } from "./Art";

const heading = "text-3xl leading-[1.15] text-gray-900 sm:text-4xl xl:text-[2.75rem] xl:leading-[1.15]";
const red = "text-red-600";

export function Intro() {
  return (
    <section className="bg-white px-5 pb-16 pt-8 sm:px-8 lg:pb-20 lg:pt-10">
      <div data-motion="intro" className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-20">
        <h2 className="text-3xl leading-[1.15] text-gray-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
          <span aria-hidden="true" className="mb-6 block h-1 w-24 rounded-full bg-red-500" />
          Super Visibility<br /><span className={red}>in Rankings</span>
        </h2>
        <p className="text-base leading-relaxed text-gray-600 lg:border-l-2 lg:border-gray-200 lg:pl-16 lg:text-lg">
          At RankMantra, we help businesses achieve higher search visibility and sustainable growth through result-oriented
          SEO and digital marketing. From technical optimization to content strategy and performance tracking, we cover
          everything you need to rank, attract, and convert the right audience.
        </p>
      </div>
    </section>
  );
}

export function CheckList({ items }) {
  return (
    <ul className="mt-7 space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3 font-medium text-gray-800 md:text-lg">
          <CircleCheck size={24} aria-hidden="true" className="shrink-0 fill-red-600 text-white" /> {item}
        </li>
      ))}
    </ul>
  );
}

function IconRow({ items }) {
  return (
    <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-6 sm:gap-x-14 lg:gap-x-5 xl:gap-x-14">
      {items.map(({ Icon, label }) => (
        <li key={label[0]} className="text-sm font-semibold leading-snug text-gray-900 sm:text-base lg:text-sm xl:text-base">
          <Icon size={34} aria-hidden="true" className="mb-3 text-red-600" />
          {label[0]}<br />{label[1]}
        </li>
      ))}
    </ul>
  );
}

/* Text beside an illustration. `flip` puts the illustration on the right. */
function Row({ title, text, art, flip = false, children }) {
  return (
    <div data-motion="split" className={`grid items-center gap-12 lg:gap-16 ${flip ? "lg:grid-cols-[1fr_auto]" : "lg:grid-cols-[auto_1fr]"}`}>
      <div className={flip ? "lg:order-2" : ""}>{art}</div>
      <div>
        <h2 className={heading}>{title}</h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">{text}</p>
        {children}
      </div>
    </div>
  );
}

export function SeoServices() {
  return (
    <section id="seo-services" className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-white via-[#FAF7F5] to-white px-5 pb-36 pt-8 sm:px-8 sm:pb-44 lg:pb-52">
      <Grid />
      <div className="relative mx-auto max-w-7xl space-y-24 lg:space-y-20">
        <Row
          title={<>Rank on the <span className={red}>1st Page</span><br className="hidden lg:block" /> of <span className={red}>SERPs</span></>}
          text="Get your business in front of the right audience. We use proven SEO strategies, keyword targeting, and content optimization to help you rank higher and stay ahead of the competition."
          art={<SerpWindow />}
        >
          <CheckList items={["In-depth keyword research", "On-page & technical SEO", "High-quality, SEO-friendly content", "Continuous performance tracking"]} />
        </Row>
        <Row
          flip
          title={<>Improve the<br className="hidden lg:block" /> Performance of <span className={`block ${red}`}>Your Web Pages</span></>}
          text="A faster, optimized website not only ranks better but also delivers a smoother experience for your users. We analyze, optimize, and enhance your web pages for speed, usability, and search visibility."
          art={<div className="xl:-mr-14"><SpeedLaptop /></div>}
        >
          <IconRow items={[{ Icon: Zap, label: ["Faster", "Load Times"] }, { Icon: Monitor, label: ["Better", "User Experience"] }, { Icon: TrendingUp, label: ["Higher", "Search Rankings"] }]} />
        </Row>
        <Row
          title={<>Track <span className={red}>Your Keywords</span></>}
          text="Stay on top of your search performance with accurate keyword tracking. Monitor rankings, discover new opportunities, and make data-backed decisions to keep improving your visibility and traffic."
          art={<KeywordKeys />}
        >
          <IconRow items={[{ Icon: Target, label: ["Real-time", "Rank Tracking"] }, { Icon: ChartNoAxesColumnIncreasing, label: ["Performance", "Insights"] }, { Icon: Bell, label: ["Opportunity", "Alerts"] }]} />
        </Row>
        <Row
          flip
          title={<>Importance of <span className={red}>APIs</span></>}
          text="APIs (Application Programming Interfaces) play a crucial role in modern SEO and marketing. They help automate tasks, integrate powerful tools, and unlock deeper insights for smarter, faster decisions."
          art={<ApiChip />}
        >
          <CheckList items={["Connect with SEO & marketing tools", "Automate data collection & reporting", "Get real-time, accurate insights", "Build scalable marketing workflows"]} />
        </Row>
      </div>
    </section>
  );
}

const steps = [
  { title: "Schedule a Call", text: "Tell us about your business goals and challenges.", Icon: CalendarCheck },
  { title: "Get Your Plan", text: "Receive a tailored SEO & marketing strategy.", Icon: ClipboardList },
  { title: "Grow Online", text: "We implement, track, and continuously improve results.", Icon: Rocket },
];

/* Pulled up over the section before it, so the wavy top edge has something to cut into. */
export function Process() {
  const wave = "absolute inset-x-0 h-[60px] w-full sm:h-[90px] lg:h-[120px]";
  return (
    <section className="relative -mt-[60px] text-white sm:-mt-[90px] lg:-mt-[120px]">
      <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className={`${wave} top-0`}>
        <path d="M0 34 C120 56 240 50 350 44 L240 121 H0Z" fill="#dc2626" />
        <path d="M0 121 C110 54 250 56 380 40 C540 20 620 0 760 2 C960 6 1080 74 1240 74 C1330 74 1390 58 1440 36 V121 H0Z" fill="#450a0a" />
      </svg>
      <div className="pt-[59px] sm:pt-[89px] lg:pt-[119px]">
        <div className="relative bg-gradient-to-b from-[#450a0a] via-[#2a0a0e] to-[#2a0a0e] px-5 pb-28 sm:px-8 sm:pb-36 lg:pb-40">
          <Grid dark />
          <div className="relative mx-auto max-w-6xl lg:-mt-10">
            <h2 data-motion="rise" className="text-center text-3xl leading-[1.2] text-white sm:text-4xl lg:text-5xl lg:leading-[1.2]">
              Our Proven Process<br />to Grow <span className="text-red-500">Your Rankings</span>
            </h2>
            <ol data-motion="row" className="mt-16 grid gap-14 md:grid-cols-3 md:gap-8 lg:mt-14">
              {steps.map(({ title, text, Icon }, i) => (
                <li key={title} className="relative text-center">
                  {i < steps.length - 1 && (
                    <svg data-link aria-hidden="true" viewBox="0 0 300 60" preserveAspectRatio="none" fill="none" className="absolute left-[calc(50%+66px)] top-5 hidden h-[60px] w-[calc(100%-100px)] md:block">
                      <path d={i ? "M0 14 C80 18 90 50 160 48 C230 46 230 14 300 12" : "M0 14 C70 30 90 50 150 48 C220 44 220 12 300 10"} stroke="#f87171" strokeWidth="2" strokeDasharray="6 7" vectorEffect="non-scaling-stroke" />
                    </svg>
                  )}
                  <span className="relative mx-auto grid h-[92px] w-[104px] place-items-center rounded-[24px] bg-gradient-to-b from-white to-red-100 text-red-700 shadow-[0_7px_0_#7f1d1d]">
                    <Icon size={44} strokeWidth={1.8} aria-hidden="true" />
                    <span className="absolute -right-4 -top-5 grid h-11 w-11 place-items-center rounded-full bg-red-600 text-lg font-bold text-white">{i + 1}</span>
                  </span>
                  <h3 className="mt-8 text-xl font-bold text-white sm:text-2xl">{title}</h3>
                  <p className="mx-auto mt-2 max-w-[17rem] leading-relaxed text-red-100/80">{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className={`${wave} -bottom-px`}>
            <path d="M0 80 C120 40 260 32 420 34 C640 38 820 44 1000 52 C1180 62 1320 70 1440 28 V121 H0Z" fill="#fff" />
          </svg>
        </div>
      </div>
    </section>
  );
}
