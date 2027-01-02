"use client";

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
import { Reveal } from "@/components/home/fx";
import {
  NIGHT,
  PortfolioContact,
  PortfolioHeading as SectionHeading,
  PortfolioHero,
  PortfolioSwitcher,
  Scene3D,
  ToolsWall,
} from "./shared";

/* Live client websites. Screenshots in /our-work/web/live were captured from each live site. */
const LIVE = "/our-work/web/live";
const PROJECTS = [
  { name: "BakeMasters", type: "Bakery & online store", url: "https://bakemasters.in/", img: "/our-work/web/bakemasters-1.jpg" },
  { name: "Khushi Chauhan Designer Studio", type: "Luxury fashion", url: "https://khushichauhandesignerstudio.com/", img: "/our-work/web/khushi-1.jpg" },
  { name: "Smt. Manjira Devi University", type: "Higher education", url: "https://smdu.edu.in/", img: "/our-work/web/smdu-2.jpg" },
  { name: "Qcent by Pacific Inn", type: "Hotel", url: "https://qcenthotels.com/", img: "/our-work/web/qcent-1.jpg" },
  { name: "The Uttrayan", type: "Luxury hotel", url: "https://the-uttrayan-drab.vercel.app/", img: `${LIVE}/uttrayan.jpeg` },
  { name: "The Palm Bliss Resort", type: "Ayurvedic wellness resort", url: "https://www.thepalmblissresort-wellness.com/", img: `${LIVE}/palm-bliss.jpeg` },
  { name: "Kailasa Woods", type: "Homestay", url: "https://www.kailasawoods.com/", img: `${LIVE}/kailasa-woods.jpeg` },
  { name: "Dadi Industries", type: "Pickles online store", url: "https://dadi-industries.com/", img: `${LIVE}/dadi-industries.jpeg` },
  { name: "SWAP Windows", type: "Windows & glazing", url: "https://swapwindows.com/", img: `${LIVE}/swapwindows.jpeg` },
  { name: "Serenity Behavioral & Wellness", type: "Psychiatric care", url: "https://serenitybws.com/", img: `${LIVE}/serenity.jpeg` },
  { name: "Hotel Chandraa Celebrations", type: "Hotel & banquets", url: "https://chandraacelebrations.com/", img: `${LIVE}/chandraa.jpeg` },
  { name: "Hotel Ganga Heritage", type: "Hotel", url: "https://hotelgangaheritage.com/", img: `${LIVE}/ganga-heritage.jpeg` },
  { name: "Hotel Shree Radhe Radhe", type: "Hotel booking", url: "https://hotel-shree-radhe-radhe.vercel.app/", img: `${LIVE}/shree-radhe.jpeg` },
  { name: "Fair Lane Car Wash", type: "Car wash", url: "https://fair-lane-car-wash.vercel.app/", img: `${LIVE}/fair-lane.jpeg` },
  { name: "Bright Funding", type: "Business lending", url: "https://bright-funding-website.vercel.app/", img: `${LIVE}/bright-funding.jpeg` },
  { name: "Mers Holdings", type: "Real estate", url: "https://real-estate-puce-psi-69.vercel.app/", img: `${LIVE}/mers-holding.jpeg` },
  { name: "Windlass Valley", type: "Property listings", url: "https://windlass-valley.vercel.app/", img: `${LIVE}/windlass.jpeg` },
  { name: "Architylez", type: "Architecture studio", url: "https://architylez.vercel.app/", img: `${LIVE}/architylez.jpeg` },
  { name: "3D Minerals", type: "Mining technology", url: "https://3d-minerals.vercel.app/", img: `${LIVE}/3d-minerals.jpeg` },
  { name: "757 Defense", type: "Criminal defence law", url: "https://757defence-u9en.vercel.app/", img: `${LIVE}/757-defense.jpeg` },
  { name: "Furr Velvet Sphynx", type: "Cat breeder", url: "https://furrvelvetsphynx.com.au/", img: `${LIVE}/furr-velvet.jpeg` },
  { name: "Ila Garg", type: "Wellness coaching", url: "https://calmind-wellness-portal.vercel.app/", img: `${LIVE}/ila-garg.jpeg` },
  { name: "Careland Home Care", type: "Home care", url: "https://careland-hc.vercel.app/", img: `${LIVE}/careland.jpeg` },
  { name: "The Learning Roots", type: "Early learning", url: "https://thelearningroots.in/", img: `${LIVE}/learning-roots.jpeg` },
  { name: "ExpoDigital Group", type: "Company website", url: "https://expodigitalgroup.vercel.app/", img: `${LIVE}/expodigital.jpeg` },
  { name: "Tarot", type: "Tarot reading app", url: "https://tarot-liart.vercel.app/", img: `${LIVE}/tarot.jpeg` },
  { name: "E-commerce Bakers", type: "Bakery store", url: "https://ecommerce-bakers-layout-2.vercel.app/", img: `${LIVE}/ecommerce-bakers.jpeg` },
  { name: "Abhinav Agro Farm", type: "Farm tourism", url: "https://abhinavagrofarm.com/", img: `${LIVE}/abhinav-agro.jpeg` },
  { name: "The Pearl", type: "Bar, club & events", url: "https://thepearlnightclub-beige.vercel.app/", img: `${LIVE}/the-pearl.jpeg` },
  { name: "MedIntegrity Group", type: "Medical equipment advisory", url: "https://medintegrity-group.com/", img: `${LIVE}/medintegrity.jpeg` },
  { name: "Andre Loonstra Beheer", type: "Storage & transport", url: "https://andreloonstrabeheer.com/", img: `${LIVE}/andre-loonstra.jpeg` },
  { name: "Instant Healing Therapy", type: "Energy healing & courses", url: "https://instanthealingtherapy.com/", img: `${LIVE}/instant-healing.jpeg` },
];

const host = (url) => new URL(url).hostname.replace(/^www\./, "");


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

/* One card on the hero wall. Copies made for the seamless loop are hidden from assistive tech. */
function WallCard({ p, copy }) {
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={copy || undefined}
      tabIndex={copy ? -1 : undefined}
      className="group block w-[260px] shrink-0 transition duration-300 hover:-translate-y-3 focus-visible:-translate-y-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-[360px]"
    >
      <Browser url={host(p.url)} dark className="shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] group-hover:shadow-[0_40px_80px_-20px_rgba(220,38,38,0.6)]">
        <div className="relative aspect-[16/10] overflow-hidden bg-[#2a0e11]">
          <img src={p.img} alt={copy ? "" : `${p.name} website`} loading="lazy" className="h-full w-full object-cover object-top" />
          <span className="absolute inset-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="text-sm font-bold text-white">{p.name}</span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-red-700">
              Visit site <ArrowUpRight size={13} aria-hidden />
            </span>
          </span>
        </div>
      </Browser>
    </a>
  );
}

/* Hero visual: every client site on a tilted 3D wall, three rows drifting in opposite directions.
   It keeps moving on hover; keyboard focus pauses it; reduced motion stops it (see .rm-marquee in globals.css). */
function MarqueeWall() {
  const rows = [0, 1, 2].map((r) => PROJECTS.filter((_, i) => i % 3 === r));
  return (
    <div className="rm-wall relative mt-10 h-[660px] overflow-hidden sm:h-[880px]">
      <Scene3D className="absolute inset-0" range={3} perspective={1800}>
        <div
          className="absolute left-1/2 top-1/2 flex flex-col items-center gap-8"
          style={{ transform: "translate(-50%, -50%) rotateX(24deg) rotateY(-12deg) rotateZ(5deg)", transformStyle: "preserve-3d" }}
        >
          {rows.map((row, r) => (
            <div
              key={r}
              className={`rm-marquee flex w-max gap-8 ${r % 2 ? "rm-marquee-rev" : ""}`}
              style={{ "--rm-dur": `${70 + r * 12}s` }}
            >
              {[...row, ...row].map((p, i) => (
                <WallCard key={`${p.name}-${i}`} p={p} copy={i >= row.length} />
              ))}
            </div>
          ))}
        </div>
      </Scene3D>
      {/* fade the wall into the stage at the edges */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[12%]" style={{ background: `linear-gradient(90deg, ${NIGHT}, transparent)` }} />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-[12%]" style={{ background: `linear-gradient(270deg, ${NIGHT}, transparent)` }} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-10" style={{ background: `linear-gradient(180deg, ${NIGHT}, transparent)` }} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-12" style={{ background: `linear-gradient(0deg, ${NIGHT}, transparent)` }} />
    </div>
  );
}

/* Every project as a still card with its link, for visitors who'd rather not chase the moving wall. */
function ProjectGrid() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {PROJECTS.map((p, i) => (
        <Reveal key={p.name} delay={(i % 4) * 0.05}>
          <li className="h-full">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#eadfd9] bg-white shadow-[0_8px_0_#eadfd9] transition duration-200 hover:translate-y-1 hover:shadow-[0_4px_0_#fecaca] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
            >
              <span className="block aspect-[16/10] overflow-hidden border-b border-[#f0e7e2] bg-[#f4efec]">
                <img src={p.img} alt="" loading="lazy" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]" />
              </span>
              <span className="flex flex-1 items-end justify-between gap-3 p-5">
                <span className="min-w-0">
                  <span className="block font-bold leading-snug text-gray-900">{p.name}</span>
                  <span className="mt-0.5 block text-sm text-gray-500">{p.type}</span>
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEFAF8] text-gray-700 transition group-hover:bg-red-600 group-hover:text-white" aria-hidden>
                  <ArrowUpRight size={18} />
                </span>
              </span>
              <span className="sr-only">Visit {host(p.url)} (opens in a new tab)</span>
            </a>
          </li>
        </Reveal>
      ))}
    </ul>
  );
}

export default function WebDevPortfolio() {
  return (
    <>
      <NavBar />
      <main className="clean-type bg-[#FEFAF8]">
        <PortfolioHero
          current="web-development"
          layout="stacked"
          title="Websites that look sharp"
          highlight="and grow your business."
          lead="At Rankmantra we create modern, responsive, high-performing websites. From business sites to landing pages and e-commerce stores, we focus on clean design, smooth functionality and user-friendly experiences that build credibility and generate leads."
          stats={[{ value: `${PROJECTS.length}`, label: "Live client websites" }]}
          visual={<MarqueeWall />}
        />

        <PortfolioSwitcher current="web-development" />

        {/* Projects */}
        <section id="work" className="scroll-mt-24 px-5 pb-24 pt-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              title="Every site" highlight="we've launched"
              lead="Hotels, shops, schools, clinics and more. Open any project to see the live website."
            />
            <div className="mt-14">
              <ProjectGrid />
            </div>
          </div>
        </section>


        {/* Process */}
        <section className="relative overflow-hidden bg-[#1A0709] px-5 py-24 text-white sm:px-8">
          <div aria-hidden className="absolute left-1/2 top-0 h-80 w-[60%] -translate-x-1/2 rounded-full bg-red-600/20 blur-[120px]" />
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading dark eyebrow="How we work" title="Our development" highlight="process" lead="Five clear steps from first conversation to a live, smooth-running website." />
            <ol className="relative mt-16 grid gap-6 md:grid-cols-5">
              <span aria-hidden className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-red-500/60 to-transparent md:block" />
              {PROCESS.map(({ Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.08}>
                  <li className="relative">
                    <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#2a0e11] text-red-300 shadow-[0_0_0_6px_#1A0709]">
                      <Icon size={26} />
                    </span>
                    <span className="mt-6 block text-sm font-semibold text-red-300">Step {i + 1}</span>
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
