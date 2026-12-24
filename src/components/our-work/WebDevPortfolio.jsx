"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ClipboardList,
  Code2,
  Gauge,
  ImageDown,
  Layers,
  Lock,
  PenTool,
  Rocket,
  ShieldCheck,
  Smartphone,
  TestTube2,
  Zap,
} from "lucide-react";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import { Reveal, SectionHeading } from "@/components/home/fx";
import { PortfolioContact, PortfolioHero, PortfolioSwitcher, ToolsWall } from "./shared";

const PROJECTS = [
  {
    name: "BakeMasters",
    type: "Bakery & online store",
    url: "bakemasters.in",
    accent: "#c2581f",
    summary:
      "A modern, visually appealing bakery website that showcases premium cakes, desserts and bakery products with a smooth user experience.",
    features: ["Responsive design", "Engaging product visuals", "Organised menu sections", "Easy navigation"],
    shots: ["/our-work/web/bakemasters-1.jpg", "/our-work/web/bakemasters-2.jpg", "/our-work/web/bakemasters-3.jpg"],
  },
  {
    name: "Khushi Chauhan Designer Studio",
    type: "Luxury fashion",
    url: "khushichauhandesignerstudio.com",
    accent: "#8b1d2c",
    summary:
      "A premium fashion website that presents luxury designer collections through an elegant, modern experience that reflects the brand's identity.",
    features: ["High-end visuals", "Responsive design", "Smooth navigation", "Sophisticated layout"],
    shots: ["/our-work/web/khushi-1.jpg", "/our-work/web/khushi-2.jpg", "/our-work/web/khushi-3.jpg"],
  },
  {
    name: "Smt. Manjira Devi University",
    type: "Higher education",
    url: "smdu.edu.in",
    accent: "#ea6a12",
    summary:
      "A modern, informative university website that gives students and visitors a seamless way to explore courses, admissions and campus life.",
    features: ["Structured course information", "Admission sections", "Campus highlights", "Professional interface"],
    shots: ["/our-work/web/smdu-2.jpg", "/our-work/web/smdu-1.jpg", "/our-work/web/smdu-3.jpg"],
  },
  {
    name: "Qcent by Pacific Inn",
    type: "Hotels & hospitality",
    url: "qcenthotels.com",
    accent: "#b08a57",
    summary:
      "A hospitality website built around a premium, seamless booking experience that reflects the brand's luxury stays.",
    features: ["Elegant design", "Property showcases", "Room listings", "User-friendly navigation"],
    shots: ["/our-work/web/qcent-1.jpg", "/our-work/web/qcent-2.jpg", "/our-work/web/qcent-3.jpg"],
  },
];

const PROCESS = [
  { Icon: ClipboardList, title: "Planning", text: "We understand your business goals, target audience and project requirements to create a clear website strategy." },
  { Icon: PenTool, title: "Design", text: "Our team designs visually appealing, user-friendly layouts focused on branding, engagement and conversions." },
  { Icon: Code2, title: "Development", text: "We develop fast, secure and responsive websites using modern technologies and best practices." },
  { Icon: TestTube2, title: "Testing", text: "Every website is tested for speed, responsiveness, functionality and browser compatibility before launch." },
  { Icon: Rocket, title: "Launch", text: "Once approved, we deploy the website and make sure everything runs smoothly for a seamless online presence." },
];

const TOOLS = [
  { name: "JavaScript", img: "/our-work/tools/js.png" },
  { name: "TypeScript", img: "/our-work/tools/typescript.png" },
  { name: "React", img: "/our-work/tools/react.png" },
  { name: "Next.js", img: "/our-work/tools/nextjs.png" },
  { name: "Node.js", img: "/our-work/tools/nodejs.png" },
  { name: "Express", img: "/our-work/tools/express.png" },
  { name: "MongoDB", img: "/our-work/tools/mongodb.png" },
  { name: "WordPress", img: "/our-work/tools/wordpress.png" },
];

/* A browser window frame around a screenshot. */
function Browser({ url, children, className = "", dark = false }) {
  return (
    <div className={`overflow-hidden rounded-2xl border shadow-2xl ${dark ? "border-white/10 bg-[#1b1818]" : "border-[#eadfd9] bg-white"} ${className}`}>
      <div className={`flex items-center gap-3 border-b px-4 py-2.5 ${dark ? "border-white/10" : "border-[#f0e7e2] bg-[#faf6f4]"}`}>
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className={`flex flex-1 items-center gap-1.5 truncate rounded-md px-3 py-1 text-[11px] ${dark ? "bg-white/5 text-white/60" : "bg-white text-gray-500"}`}>
          <Lock size={10} /> {url}
        </span>
      </div>
      {children}
    </div>
  );
}

/* Hero visual: the four project covers fanned out like a stack of windows. */
function HeroStack() {
  const reduce = useReducedMotion();
  const layout = [
    { r: -9, x: "-6%", y: "8%" },
    { r: -3, x: "4%", y: "2%" },
    { r: 4, x: "12%", y: "-4%" },
  ];
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-xl">
      {PROJECTS.slice(1).map((p, i) => (
        <motion.div
          key={p.name}
          initial={reduce ? false : { opacity: 0, y: 60, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: layout[i].r }}
          transition={{ delay: 0.2 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-0 w-[88%]"
          style={{ left: layout[i].x, top: layout[i].y }}
        >
          <Browser url={p.url} dark>
            <img src={p.shots[0]} alt="" className="aspect-[16/9] w-full object-cover object-top" />
          </Browser>
        </motion.div>
      ))}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 right-0 w-[78%]"
      >
        <Browser url={PROJECTS[0].url} dark className="shadow-[0_30px_80px_-20px_rgba(220,38,38,0.55)]">
          <img src={PROJECTS[0].shots[0]} alt="BakeMasters website" className="aspect-[16/9] w-full object-cover object-top" />
        </Browser>
      </motion.div>
    </div>
  );
}

/* One project: browser preview with a screenshot switcher, and the case notes. */
function ProjectShowcase({ project, index }) {
  const [shot, setShot] = useState(0);
  const flip = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      {/* giant index number */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -top-16 select-none text-[160px] font-black leading-none text-[#f1e7e2] sm:text-[200px] ${flip ? "right-0" : "left-0"}`}
      >
        {num}
      </span>

      <Reveal className={`relative lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <div className="relative">
          <div aria-hidden className="absolute -inset-6 rounded-[40px] opacity-25 blur-3xl" style={{ background: project.accent }} />
          <Browser url={project.url} className="relative">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#f4efec]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={project.shots[shot]}
                  src={project.shots[shot]}
                  alt={`${project.name} website, screen ${shot + 1}`}
                  loading="lazy"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </AnimatePresence>
            </div>
          </Browser>

          {/* thumbnail switcher */}
          <div className="relative mt-4 flex gap-3">
            {project.shots.map((s, i) => (
              <button
                key={s}
                type="button"
                onClick={() => setShot(i)}
                aria-label={`Show screen ${i + 1} of ${project.name}`}
                aria-pressed={shot === i}
                className={`relative w-1/3 overflow-hidden rounded-xl border-2 transition ${
                  shot === i ? "border-red-600 shadow-lg" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img src={s} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover object-top" />
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1} className={`relative lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: project.accent }}>
          <span className="h-px w-8" style={{ background: project.accent }} />
          Project {num} · {project.type}
        </span>
        <h3 className="mt-4 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">{project.name}</h3>
        <p className="primary-font mt-4 text-base leading-relaxed text-gray-600 md:text-lg">{project.summary}</p>

        <ul className="mt-6 grid grid-cols-2 gap-2.5">
          {project.features.map((f) => (
            <li key={f} className="flex items-center gap-2 rounded-xl border border-[#eadfd9] bg-white px-3 py-2.5 text-sm font-medium text-gray-700">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: project.accent }} />
              {f}
            </li>
          ))}
        </ul>

        <a
          href={`https://${project.url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600"
        >
          Visit {project.url}
          <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Reveal>
    </article>
  );
}

export default function WebDevPortfolio() {
  return (
    <>
      <NavBar />
      <main className="bg-[#FEFAF8] secondary-font">
        <PortfolioHero
          current="web-development"
          eyebrow="Portfolio · Website Development"
          title="Websites that look sharp and"
          highlight="grow your business."
          lead="At Rankmantra we create modern, responsive, high-performing websites. From business sites to landing pages and e-commerce stores, we focus on clean design, smooth functionality and user-friendly experiences that build credibility and generate leads."
          stats={[
            { value: "4", label: "Featured builds" },
            { value: "5", label: "Step process" },
            { value: "100%", label: "Responsive" },
          ]}
          visual={<HeroStack />}
        />

        <PortfolioSwitcher current="web-development" />

        {/* Projects */}
        <section id="work" className="scroll-mt-32 px-5 pb-24 pt-10 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Selected work"
              title="Projects we're"
              highlight="proud of"
              lead="Four live websites across food, fashion, education and hospitality. Switch between screens to explore each one."
            />
            <div className="mt-28 space-y-36">
              {PROJECTS.map((p, i) => (
                <ProjectShowcase key={p.name} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="relative overflow-hidden bg-[#0d0b0b] px-5 py-24 text-white sm:px-8">
          <div aria-hidden className="absolute left-1/2 top-0 h-80 w-[60%] -translate-x-1/2 rounded-full bg-red-600/20 blur-[120px]" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading dark eyebrow="How we work" title="Our development" highlight="process" lead="Five clear steps from first conversation to a live, smooth-running website." />
            <ol className="relative mt-16 grid gap-6 md:grid-cols-5">
              <span aria-hidden className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-red-500/60 to-transparent md:block" />
              {PROCESS.map(({ Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.08}>
                  <li className="relative">
                    <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#1b1818] text-red-400 shadow-[0_0_0_6px_#0d0b0b]">
                      <Icon size={26} />
                    </span>
                    <span className="mt-6 block text-xs font-bold uppercase tracking-[0.2em] text-red-400">Step {i + 1}</span>
                    <h3 className="mt-2 text-xl font-bold">{title}</h3>
                    <p className="primary-font mt-2 text-sm leading-relaxed text-white/60">{text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Performance */}
        <section className="px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Built to perform" title="Speed & performance" highlight="optimisation" lead="Performance is a priority. We optimise every website for speed, responsiveness and a smooth user experience." />
            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              <Reveal className="lg:col-span-2">
                <div className="relative h-full overflow-hidden rounded-[32px] bg-gradient-to-br from-red-600 to-red-800 p-8 text-white sm:p-10">
                  <Gauge size={120} aria-hidden className="absolute -right-4 -top-4 text-white/10" />
                  <h3 className="flex items-center gap-3 text-2xl font-extrabold"><Zap /> Page speed optimisation</h3>
                  <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                    {[
                      [ImageDown, "Image compression & optimisation"],
                      [Code2, "Clean, lightweight code"],
                      [Layers, "Caching implementation"],
                      [Rocket, "Fast-loading site structure"],
                    ].map(([Icon, t]) => (
                      <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 font-semibold backdrop-blur">
                        <Icon size={20} className="shrink-0 text-red-200" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="h-full rounded-[32px] border border-[#eadfd9] bg-white p-8 shadow-[0_6px_0_#eadfd9]">
                  <h3 className="flex items-center gap-3 text-xl font-extrabold text-gray-900"><Smartphone className="text-red-600" /> Mobile responsiveness</h3>
                  <ul className="primary-font mt-6 space-y-3 text-gray-600">
                    <li>Fully responsive design for all devices</li>
                    <li>Mobile-friendly layouts and navigation</li>
                    <li>Optimised experience on phones, tablets and desktops</li>
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.15} className="lg:col-span-3">
                <div className="flex flex-col gap-6 rounded-[32px] border border-[#eadfd9] bg-white p-8 shadow-[0_6px_0_#eadfd9] sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="flex items-center gap-3 text-xl font-extrabold text-gray-900"><ShieldCheck className="text-red-600" /> Performance & security</h3>
                  <ul className="flex flex-wrap gap-2.5">
                    {["Secure website setup", "Regular performance checks", "SEO-friendly development"].map((t) => (
                      <li key={t} className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-700">{t}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Tools */}
        <section className="px-5 pb-24 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <SectionHeading eyebrow="Our stack" title="Tools &" highlight="technologies" />
            <div className="mt-12">
              <ToolsWall tools={TOOLS} />
            </div>
          </div>
        </section>

        <PortfolioContact
          title="Partner with Rankmantra to create a"
          highlight="powerful digital presence."
          lead="Tell us about your business and we'll plan a website that looks great, loads fast and brings in leads."
        />
      </main>
      <Footer />
    </>
  );
}
