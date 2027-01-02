"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Eye,
  FileText,
  Gauge,
  Link2,
  MapPin,
  MessageSquareText,
  Search,
  ShieldCheck,
  Swords,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import { Reveal } from "@/components/home/fx";
import {
  PortfolioContact,
  PortfolioHeading as SectionHeading,
  PortfolioHero,
  PortfolioSwitcher,
  Scene3D,
  ToolsWall,
} from "./shared";

/* Keyword data from the SEO portfolio PDF: [keyword, previous rank, current rank]. */
const PROJECTS = [
  {
    id: "atlantic",
    client: "Atlantic Orthopedic & Sports Medicine",
    kind: "SEO keyword ranking",
    market: "Google USA · Staten Island & Brooklyn",
    url: "https://www.atlanticsportsmed.com/",
    note: "Current data recorded 1 May",
    rows: [
      ["Atlantic Orthopedic & Sports Medicine", 70, 1],
      ["Elbow Pain Specialists Staten Island", 80, 1],
      ["Knee Pain Specialists Staten Island", 60, 1],
      ["Shoulder Pain Specialists Staten Island", 54, 1],
      ["Sports medicine Brooklyn", 98, 4],
      ["Atlantic Orthopedics", 95, 3],
      ["Rotator Cuff Staten Island", 68, 5],
      ["Shoulder pain Brooklyn", 60, 1],
      ["ACL Tear Staten Island", 91, 7],
      ["Foot and Ankle Pain Brooklyn", 70, 1],
      ["Peptides Brooklyn", 68, 7],
      ["Neck Pain Specialists Staten Island", 103, 2],
      ["Neck pain Brooklyn", 107, 4],
    ],
  },
  {
    id: "arising",
    client: "Arising Bliss Counselling",
    kind: "Local SEO case study",
    market: "Google Canada · Toronto region",
    url: "https://arisingblisscounselling.ca/",
    note: "Focus: local SEO & keyword ranking improvement",
    rows: [
      ["Hindi counselling toronto", 102, 1],
      ["malayali therapist toronto", 89, 4],
      ["punjabi therapist toronto", 80, 2],
      ["south asian marriage counselling Toronto", 56, 1],
      ["indian couples therapist toronto", 40, 1],
      ["punjabi counselling brampton", 76, 4],
      ["South Asian Therapist Toronto Ontario", 89, 4],
      ["indian psychotherapist toronto", 78, 3],
      ["couples therapy scarborough", 65, 2],
      ["indian psychologist toronto", 68, 1],
      ["farsi therapist toronto", 70, 2],
      ["Urdu counselling Mississauga", 78, 4],
    ],
  },
  {
    id: "instant",
    client: "Instant Healing Therapy",
    kind: "SEO keyword ranking",
    market: "Google · Organic search",
    url: "https://instanthealingtherapy.com/",
    note: "Keyword ranking comparison",
    rows: [
      ["instant healing", 60, 1],
      ["quantum healing", 70, 3],
      ["quantum therapy", 75, 4],
      ["quantum healing therapy", 102, 3],
      ["quantum healing sessions", 105, 2],
      ["energy healing courses", 102, 4],
      ["energy healing techniques", 80, 7],
    ],
  },
  {
    id: "mrls",
    client: "MR L'S Bar & Restaurant",
    kind: "GMB SEO case study",
    market: "Google Maps · South Yarra, Melbourne",
    note: "Google My Business · recorded 1 May",
    rows: [
      ["south yarra bars and restaurants", 45, 1],
      ["best wine bars south yarra", 65, 2],
      ["cocktail bar south yarra", 76, 7],
      ["south yarra cocktail bars", 78, 5],
      ["best bars south yarra", 56, 1],
      ["bar in south yarra", 40, 1],
      ["restaurant in toorak", 58, 4],
    ],
  },
  {
    id: "shyam",
    client: "Shyam Brass Band",
    kind: "GMB ranking report",
    market: "Google Maps · Dehradun & Mussoorie",
    url: "https://share.google/w1QRXkWDdk79QMxOM",
    note: "Best wedding band in Dehradun · recorded 1 May",
    rows: [
      ["best wedding band in Dehradun", 40, 1],
      ["best band in dehradun", 45, 1],
      ["band wala in Dehradun", 58, 1],
      ["band in Dehradun", 45, 1],
      ["best wedding band in Mussoorie", 39, 2],
    ],
  },
];

const ALL_ROWS = PROJECTS.flatMap((p) => p.rows);
const TOTAL_KEYWORDS = ALL_ROWS.length;
const TOP3 = ALL_ROWS.filter((r) => r[2] <= 3).length;

const WHY = [
  { Icon: Eye, text: "Increases online visibility and brand awareness" },
  { Icon: Users, text: "Drives high-quality organic traffic" },
  { Icon: ShieldCheck, text: "Builds trust and credibility" },
  { Icon: TrendingUp, text: "Generates consistent leads and sales" },
  { Icon: Wallet, text: "Reduces dependency on paid advertising" },
  { Icon: Swords, text: "Helps you stay ahead of competitors" },
];

const SEO_STEPS = [
  { Icon: Search, title: "Website audit", text: "Identify technical issues, speed and performance gaps." },
  { Icon: Target, title: "Keyword research", text: "Target high-intent, relevant search keywords." },
  { Icon: FileText, title: "On-page optimisation", text: "Optimise titles, meta descriptions, headings and content." },
  { Icon: Wrench, title: "Technical SEO", text: "Improve site speed, mobile-friendliness, indexing and crawlability." },
  { Icon: MessageSquareText, title: "Content strategy", text: "Create SEO-friendly blogs and landing pages." },
  { Icon: Link2, title: "Link building", text: "Build high-quality backlinks for authority." },
  { Icon: BarChart3, title: "Reporting & optimisation", text: "Monthly tracking and continuous improvement." },
];

const GMB_STEPS = [
  "GMB profile setup & optimisation",
  "Keyword-rich business description",
  "Regular posts & updates",
  "Review management & responses",
  "Local SEO optimisation (NAP consistency)",
  "Image & service updates",
];

const STRATEGY = [
  "Focus on high-intent keywords that convert",
  "Optimise both on-page and technical aspects",
  "Build authority through quality backlinks",
  "Prioritise user experience and mobile optimisation",
  "Continuously analyse and improve performance",
];

const TOOLS = [
  { name: "Semrush", img: "/our-work/tools/semrush.png" },
  { name: "Ahrefs", img: "/our-work/tools/ahrefs.png" },
  { name: "Screaming Frog", img: "/our-work/tools/screaming-frog.png" },
  { name: "Google Ads", img: "/our-work/tools/google-ads.png" },
  { name: "WordPress", img: "/our-work/tools/wordpress-blue.png" },
  { name: "HubSpot", img: "/our-work/tools/hubspot.png" },
  { name: "Meta", img: "/our-work/tools/meta.png" },
  { name: "Canva", img: "/our-work/tools/canva.png" },
];

/* Position scale for the climb chart: #1 sits at the right edge, #110 at the left. */
const MAX_RANK = 110;
const pos = (rank) => ((MAX_RANK - rank) / (MAX_RANK - 1)) * 100;

/* Hero visual: isometric rank towers on the stage floor. Each tower's height is the
   number of positions a real client keyword climbed, and each one tops out at #1. */
const TOWERS = [
  ["best wedding band in Dehradun", 40, 1],
  ["Knee Pain Specialists Staten Island", 60, 1],
  ["Hindi counselling toronto", 102, 1],
  ["best bars south yarra", 56, 1],
];
const FLOOR = 340; // px, square floor plane
const FOOT = 58; // px, tower footprint
const PX_PER_RANK = 2.3;

function Tower({ kw, from, to, x, y, delay }) {
  const reduce = useReducedMotion();
  const H = Math.round((from - to) * PX_PER_RANK);
  const h = useMotionValue(reduce ? H : 0);
  useEffect(() => {
    if (reduce) return;
    const c = animate(h, H, { delay, duration: 1.4, ease: [0.22, 1, 0.36, 1] });
    return c.stop;
  }, [H, delay, h, reduce]);
  const face = { position: "absolute", transformStyle: "preserve-3d" };
  return (
    <div className="absolute" style={{ left: x, top: y, width: FOOT, height: FOOT, transformStyle: "preserve-3d" }} title={`${kw}: #${from} to #${to}`}>
      {/* front face (+y), stands up from the near edge */}
      <motion.div
        style={{ ...face, left: 0, top: FOOT, width: FOOT, height: h, transformOrigin: "top", rotateX: 90 }}
        className="bg-gradient-to-b from-red-900 to-red-600"
      />
      {/* side face (+x) */}
      <motion.div
        style={{ ...face, left: FOOT, top: 0, width: h, height: FOOT, transformOrigin: "left", rotateY: -90 }}
        className="bg-gradient-to-r from-[#5b0f14] to-red-800"
      />
      {/* top face, with an upright #1 badge */}
      <motion.div style={{ ...face, inset: 0, z: h }} className="bg-red-400">
        <div
          className="absolute left-1/2 top-1/2 flex flex-col items-center"
          style={{ transform: "translate(-50%, -50%) rotateZ(-45deg) rotateX(-58deg) translateY(-34px)", transformStyle: "preserve-3d" }}
        >
          <span className="rounded-lg bg-white px-2 py-1 text-sm font-black leading-none text-red-600 shadow-lg">#{to}</span>
          <span className="mt-1 whitespace-nowrap text-[10px] font-semibold text-white/80">from #{from}</span>
        </div>
      </motion.div>
    </div>
  );
}

function HeroTowers() {
  // towers sit on one diagonal of the floor, so on screen they line up left to right
  const spots = [
    [24, 250],
    [98, 176],
    [172, 102],
    [246, 28],
  ];
  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <Scene3D className="relative mx-auto h-[420px] w-full sm:h-[480px]" range={5}>
        <div className="absolute left-1/2 top-[58%] origin-center scale-[0.78] sm:scale-100" style={{ transformStyle: "preserve-3d", transform: "translate(-50%, -50%)" }}>
          <div
            className="relative rounded-[28px] border border-red-200/15"
            style={{
              width: FLOOR,
              height: FLOOR,
              transform: "rotateX(58deg) rotateZ(45deg)",
              transformStyle: "preserve-3d",
              background:
                "radial-gradient(circle at 50% 50%, rgba(220,38,38,0.28), transparent 70%), linear-gradient(rgba(254,202,202,0.12) 1px, transparent 1px) 0 0 / 34px 34px, linear-gradient(90deg, rgba(254,202,202,0.12) 1px, transparent 1px) 0 0 / 34px 34px",
            }}
          >
            {TOWERS.map(([kw, from, to], i) => (
              <Tower key={kw} kw={kw} from={from} to={to} x={spots[i][0]} y={spots[i][1]} delay={0.3 + i * 0.15} />
            ))}
          </div>
        </div>
      </Scene3D>
      <ul className="relative -mt-6 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4">
        {TOWERS.map(([kw, from, to]) => (
          <li key={kw} className="leading-snug text-white/70">
            <span className="block font-bold text-white">#{from} to #{to}</span>
            {kw}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* One keyword: a track with the old rank as a hollow dot and a red bar climbing to the new rank. */
function ClimbRow({ row, index }) {
  const [kw, from, to] = row;
  const reduce = useReducedMotion();
  const left = pos(from);
  const right = pos(to);
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3 sm:grid-cols-[minmax(0,15rem)_1fr_auto]">
      <span className="truncate text-sm font-semibold text-gray-800" title={kw}>{kw}</span>
      <span className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto">
        <span className="relative block h-3 rounded-full bg-[#f1e7e2]">
          <motion.span
            className="absolute inset-y-0 rounded-full bg-gradient-to-r from-red-300 to-red-600"
            style={{ left: `${left}%` }}
            initial={reduce ? false : { width: 0 }}
            whileInView={{ width: `${right - left}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
          />
          <span
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gray-400 bg-white"
            style={{ left: `${left}%` }}
            title={`Previous rank #${from}`}
          />
          <motion.span
            className="absolute top-1/2 flex h-6 min-w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-black text-white shadow-md"
            initial={reduce ? false : { left: `${left}%` }}
            whileInView={{ left: `${right}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            #{to}
          </motion.span>
        </span>
      </span>
      <span className="row-start-1 col-start-2 justify-self-end rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 sm:col-start-3">
        +{from - to}
      </span>
    </li>
  );
}

function RankClimb() {
  const [active, setActive] = useState(PROJECTS[0].id);
  const project = PROJECTS.find((p) => p.id === active);
  const stats = useMemo(() => {
    const gains = project.rows.map((r) => r[1] - r[2]);
    return {
      tracked: project.rows.length,
      top3: project.rows.filter((r) => r[2] <= 3).length,
      avg: Math.round(gains.reduce((a, b) => a + b, 0) / gains.length),
      best: Math.max(...gains),
    };
  }, [project]);

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      {/* client tabs */}
      <div role="tablist" aria-label="SEO case studies" className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {PROJECTS.map((p) => {
          const on = p.id === active;
          return (
            <button
              key={p.id}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(p.id)}
              className={`relative shrink-0 rounded-2xl border p-4 text-left transition lg:w-full ${
                on ? "border-red-600 bg-white shadow-[0_6px_0_#fecaca]" : "border-[#eadfd9] bg-white/60 hover:bg-white"
              }`}
            >
              <span className={`text-xs font-semibold ${on ? "text-red-600" : "text-gray-400"}`}>{p.market}</span>
              <span className="mt-1 block max-w-[14rem] text-sm font-bold leading-snug text-gray-900">{p.client}</span>
              <span className="mt-1 block text-xs text-gray-500">{p.kind}</span>
            </button>
          );
        })}
      </div>

      {/* chart panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={project.id}
          role="tabpanel"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="rounded-[32px] border border-[#eadfd9] bg-white p-6 shadow-[0_10px_0_#eadfd9,0_30px_60px_-30px_rgba(122,105,96,0.4)] sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-[#f1e7e2] pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                <MapPin size={12} /> {project.market}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl">{project.client}</h3>
              <p className="primary-font mt-1 text-sm text-gray-500">{project.note}</p>
            </div>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#eadfd9] px-4 py-2 text-xs font-bold text-gray-700 transition hover:border-red-600 hover:text-red-600"
              >
                {project.id === "shyam" ? "View GMB profile" : "Visit website"} <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["Keywords tracked", stats.tracked],
              ["Now in top 3", stats.top3],
              ["Avg. jump", `+${stats.avg}`],
              ["Biggest jump", `+${stats.best}`],
            ].map(([label, v]) => (
              <div key={label} className="rounded-2xl bg-[#FEFAF8] p-4">
                <dt className="text-xs font-semibold text-gray-500">{label}</dt>
                <dd className="mt-1 text-2xl font-black text-gray-900">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 hidden grid-cols-[minmax(0,15rem)_1fr_auto] gap-4 text-xs font-semibold text-gray-500 sm:grid">
            <span>Keyword</span>
            <span className="flex justify-between"><span>Rank #{MAX_RANK}</span><span>Rank #1</span></span>
            <span>Gain</span>
          </div>
          <ul className="mt-2 divide-y divide-[#f7f0ec]">
            {project.rows.map((r, i) => (
              <ClimbRow key={r[0]} row={r} index={i} />
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full border-2 border-gray-400 bg-white" /> Previous rank</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-red-600" /> Current rank</span>
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function SeoPortfolio() {
  return (
    <>
      <NavBar />
      <main className="clean-type bg-[#FEFAF8]">
        <PortfolioHero
          current="seo"
          title="Rankings that turn"
          highlight="into real growth."
          lead="We deliver result-driven SEO strategies that help businesses rank higher, attract quality traffic and generate consistent leads. Technical expertise plus data-backed insights, with sustainable practices that drive measurable results."
          stats={[
            { value: TOTAL_KEYWORDS, label: "Keywords tracked" },
            { value: TOP3, label: "Now in top 3" },
            { value: "4", label: "Countries" },
          ]}
          visual={<HeroTowers />}
        />

        <PortfolioSwitcher current="seo" />

        {/* Case studies */}
        <section id="work" className="scroll-mt-24 px-5 pb-24 pt-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Case studies"
              title="Watch the"
              highlight="rankings climb"
              lead="Real keyword data from five clients in the USA, Canada, Australia and India. Pick a project to see every keyword move from where it started to where it ranks now."
            />
            <div className="mt-14">
              <RankClimb />
            </div>
          </div>
        </section>

        {/* What is SEO + why */}
        <section className="relative overflow-hidden bg-[#1A0709] px-5 py-24 text-white sm:px-8">
          <div aria-hidden className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-red-600/25 blur-[120px]" />
          <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
            <Reveal>
                            <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                Being found is <span className="text-red-500">the first sale.</span>
              </h2>
              <p className="primary-font mt-6 text-lg leading-relaxed text-white/70">
                Search Engine Optimization is the process of improving a website&apos;s visibility on search engines like Google to attract organic, free traffic.
              </p>
              <p className="primary-font mt-4 text-lg leading-relaxed text-white/70">
                Without SEO, even the best-designed website may stay invisible to potential customers.
              </p>
            </Reveal>
            <div>
              <Reveal>
                <h3 className="mb-5 text-lg font-bold text-white">Why your website needs SEO</h3>
              </Reveal>
              <ul className="grid gap-3 sm:grid-cols-2">
                {WHY.map(({ Icon, text }, i) => (
                  <Reveal key={text} delay={i * 0.06}>
                    <li className="flex h-full items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-600/20 text-red-400">
                        <Icon size={18} />
                      </span>
                      <span className="text-sm font-semibold leading-snug">{text}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="How we work" title="Our SEO &" highlight="GMB process" />
            <div className="mt-14 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
              <ol className="relative space-y-4 border-l-2 border-dashed border-red-200 pl-8">
                {SEO_STEPS.map(({ Icon, title, text }, i) => (
                  <Reveal key={title} delay={i * 0.05}>
                    <li className="relative rounded-2xl border border-[#eadfd9] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-[0_6px_0_#fecaca]">
                      <span className="absolute -left-[3.05rem] top-5 flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-white ring-4 ring-[#FEFAF8]">
                        <Icon size={16} />
                      </span>
                      <h3 className="font-bold text-gray-900">
                        <span className="mr-2 text-red-600">{String(i + 1).padStart(2, "0")}</span>
                        {title}
                      </h3>
                      <p className="primary-font mt-1 text-sm text-gray-600">{text}</p>
                    </li>
                  </Reveal>
                ))}
              </ol>

              <Reveal delay={0.1}>
                <div className="sticky top-36 overflow-hidden rounded-[32px] bg-gradient-to-br from-red-600 to-red-800 p-8 text-white shadow-[0_10px_0_#7f1d1d]">
                  <MapPin size={110} aria-hidden className="absolute -right-6 -top-6 text-white/10" />
                                    <h3 className="text-2xl font-extrabold">Google My Business process</h3>
                  <ul className="mt-6 space-y-3">
                    {GMB_STEPS.map((s) => (
                      <li key={s} className="flex items-start gap-3 text-sm font-semibold">
                        <BadgeCheck size={18} className="mt-0.5 shrink-0 text-red-200" /> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Strategy */}
        <section className="px-5 pb-24 sm:px-8">
          <div className="mx-auto max-w-7xl rounded-[36px] border border-[#eadfd9] bg-white p-8 shadow-[0_8px_0_#eadfd9] sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
              <Reveal>
                                <h2 className="text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                  Our SEO strategy is <span className="text-red-600">data-driven and result-oriented.</span>
                </h2>
                <p className="primary-font mt-4 text-gray-600">
                  Our goal is not just rankings, but real business growth through organic traffic.
                </p>
                <Gauge size={56} className="mt-6 text-red-100" aria-hidden />
              </Reveal>
              <ol className="space-y-3">
                {STRATEGY.map((s, i) => (
                  <Reveal key={s} delay={i * 0.06}>
                    <li className="group flex items-center gap-5 rounded-2xl bg-[#FEFAF8] p-4 transition hover:bg-red-50">
                      <span className="text-3xl font-black text-red-200 transition group-hover:text-red-600">{i + 1}</span>
                      <span className="font-semibold text-gray-800">{s}</span>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Tools */}
        <section className="px-5 pb-24 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <SectionHeading eyebrow="Our toolkit" title="Tools we" highlight="work with" />
            <div className="mt-12">
              <ToolsWall tools={TOOLS} />
            </div>
          </div>
        </section>

        <PortfolioContact
          title="Let's work"
          highlight="together."
          lead="Tell us which keywords matter to your business and we'll show you how we'd get you there."
        />
      </main>
      <Footer />
    </>
  );
}
