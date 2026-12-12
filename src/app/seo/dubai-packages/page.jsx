import Link from "next/link";
import Image from "next/image";
import { Poppins } from "next/font/google";
import {
  ArrowRight,
  ChartColumnIncreasing,
  ChartLine,
  CircleCheck,
  Cog,
  FileSearch,
  FileText,
  MapPin,
  Megaphone,
  Play,
  Quote,
  Search,
  Star,
  Trophy,
} from "lucide-react";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import FaqAccordion from "./FaqAccordion";
import styles from "./dubai.module.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata = {
  title: "SEO Packages Dubai & UAE from AED 599 | RankMantra",
  description:
    "Grow your business with affordable, AI-powered SEO services in Dubai and across the UAE. Explore RankMantra SEO packages starting at AED 599/month.",
  alternates: {
    canonical: "https://rankmantra.com/seo/dubai-packages/",
  },
};

const img = (id, w) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const images = {
  hero: img("photo-1512453979798-5ea266f8880c", 1400),
  whyUs: img("photo-1551288049-bebda4e38f71", 1200),
  cta: img("photo-1518684079-3c830dcef090", 900),
  faq: img("photo-1526495124232-a04e1849168c", 1000),
};

// Replace with your real video link when you have one.
const videoUrl = "#process";

const stats = [
  { value: "500+", label: "Happy Clients", icon: ChartColumnIncreasing },
  { value: "98%", label: "Success Rate", icon: Trophy },
  { value: "4.9/5", label: "Client Rating", icon: Star },
];

const services = [
  {
    title: "On-Page SEO",
    description: "Optimize your website for better rankings",
    icon: Search,
  },
  {
    title: "Off-Page SEO",
    description: "Build authority with high-quality backlinks",
    icon: ChartColumnIncreasing,
  },
  {
    title: "Local SEO",
    description: "Get found in your local area in Dubai",
    icon: MapPin,
  },
  {
    title: "Technical SEO",
    description: "Improve site performance and crawlability",
    icon: Megaphone,
  },
  {
    title: "Content Strategy",
    description: "Get engaging content that ranks",
    icon: FileText,
  },
  {
    title: "SEO Analytics",
    description: "Track performance & measure growth",
    icon: ChartLine,
  },
];

const whyUs = [
  "Proven Track Record",
  "Customized SEO Strategies",
  "Transparent Reporting",
  "Dedicated Support",
];

const steps = [
  {
    title: "Strategy & Analysis",
    description: "We analyze your business and competitors.",
    icon: FileSearch,
  },
  {
    title: "Optimization",
    description: "We implement proven SEO strategies.",
    icon: Cog,
  },
  {
    title: "Growth & Success",
    description: "Watch your business grow in Dubai.",
    icon: ChartColumnIncreasing,
  },
];

const ctaPoints = [
  "Boost Your Website Traffic",
  "Get More Leads & Sales",
  "Stay Ahead of Competitors",
];

const testimonials = [
  {
    quote:
      "Their SEO strategy helped us rank on the first page. Our business has grown significantly!",
    name: "Ahmed Al Mansoori",
    role: "Business Owner, Dubai",
    avatar: img("photo-1507003211169-0a1dd7228f2d", 120),
  },
  {
    quote:
      "Professional, result-driven and highly responsive. Highly recommended!",
    name: "Sara Khan",
    role: "Marketing Head, UAE",
    avatar: img("photo-1494790108377-be9c29b29330", 120),
  },
  {
    quote:
      "Excellent service and transparent reporting. We saw amazing growth!",
    name: "Rizwan Ali",
    role: "CEO, Dubai",
    avatar: img("photo-1500648767791-00dcc994a43e", 120),
  },
];

const faqs = [
  {
    question: "Why is SEO important for businesses in Dubai?",
    answer:
      "Most customers in Dubai search on Google before they buy or book. SEO puts your business in front of them at that moment, bringing steady, high-intent traffic without paying for every click.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "Most sites see early movement on lower-competition keywords within 6–8 weeks. Competitive Dubai keywords usually take 3–6 months. We report progress every month.",
  },
  {
    question: "Do you offer local SEO services in Dubai?",
    answer:
      "Yes. We optimize your Google Business Profile, local citations and location pages so you show up in Google Maps and 'near me' searches across Dubai, Abu Dhabi, Sharjah and the rest of the UAE.",
  },
  {
    question: "What makes your SEO services different?",
    answer:
      "We combine AI-assisted keyword and competitor research with hands-on optimization by our SEO team, work in both English and Arabic, and share clear monthly reports so you always know what is improving.",
  },
];

function Eyebrow({ children, light = false }) {
  const line = light ? "bg-white/70" : "bg-red-600";
  return (
    <p
      className={`flex items-center justify-center gap-3 text-sm font-semibold ${
        light ? "text-white" : "text-red-600"
      }`}
    >
      <span aria-hidden="true" className={`h-px w-6 ${line}`} />
      {children}
      <span aria-hidden="true" className={`h-px w-6 ${line}`} />
    </p>
  );
}

function DubaiPackagesPage() {
  return (
    <div
      className={`${poppins.variable} ${styles.page} overflow-hidden bg-white text-zinc-800`}
    >
      <NavBar />
      <main className="pt-16">
        {/* ───────────── Hero ───────────── */}
        <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#eef2fb_0%,#fbf7f7_60%,#fff_100%)]">
          {/* Skyline image with curved edge */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 -z-10 hidden w-[56%] lg:block"
            style={{
              maskImage: "linear-gradient(90deg, transparent 0%, #000 22%)",
              WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 22%)",
            }}
          >
            <Image
              src={images.hero}
              alt=""
              fill
              priority
              sizes="56vw"
              className="object-cover object-[center_35%]"
            />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="heroFade" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#f3f2f8" />
                  <stop offset="1" stopColor="#f3f2f8" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="heroRed" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#ef4444" />
                  <stop offset="1" stopColor="#b91c1c" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="22" height="100" fill="url(#heroFade)" />
              <path
                d="M0,0 L10,0 C2,22 0,48 10,66 C22,86 48,92 78,100 L0,100 Z"
                fill="#fdfafa"
              />
              <path
                d="M100,14 C86,26 84,48 92,62 C96,70 99,74 100,76 Z"
                fill="url(#heroRed)"
                opacity="0.95"
              />
              <path
                d="M58,100 C74,94 88,88 100,80 L100,100 Z"
                fill="url(#heroRed)"
              />
            </svg>
          </div>

          <div className="mx-auto grid min-h-[560px] max-w-7xl items-center px-5 py-14 sm:px-8 lg:min-h-[680px] lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
            <div className="max-w-[620px]">
              <p className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-sm font-semibold text-zinc-900 ring-1 ring-red-100">
                #1 SEO Agency in Dubai
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 6"
                  className="h-3.5 w-6 rounded-[2px] shadow-sm"
                >
                  <rect width="12" height="2" fill="#00732f" />
                  <rect y="2" width="12" height="2" fill="#fff" />
                  <rect y="4" width="12" height="2" fill="#000" />
                  <rect width="3" height="6" fill="#ff0000" />
                </svg>
              </p>
              <h1 className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight !text-zinc-950 sm:text-5xl lg:text-[52px]">
                Grow Your Business with Expert{" "}
                <span className="text-red-800">SEO</span> Services in{" "}
                <span className="relative inline-block text-red-600">
                  Dubai
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 20"
                    preserveAspectRatio="none"
                    className="absolute -bottom-2 left-0 h-3 w-full text-red-600"
                  >
                    <path
                      d="M3,15 C60,4 140,3 197,10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="mt-7 max-w-md text-base leading-7 text-zinc-600 sm:text-lg">
                Get more visibility, attract high-quality leads, and boost your
                sales with result-driven SEO services.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-red-700"
                >
                  Get Started <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <a
                  href={videoUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-red-300 bg-white px-7 py-3.5 text-sm font-semibold text-zinc-900 transition hover:border-red-600"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-white">
                    <Play size={10} fill="currentColor" aria-hidden="true" />
                  </span>
                  Watch Video
                </a>
              </div>
              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5">
                {stats.map(({ value, label, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3">
                    <Icon
                      size={30}
                      className="text-red-600"
                      strokeWidth={Icon === Star ? 1.6 : 2.2}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="sr-only">{label}</dt>
                      <dd className="text-2xl font-bold leading-none text-red-600">
                        {value}
                      </dd>
                      <dd className="mt-1 text-xs text-zinc-500">{label}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            {/* Mobile image */}
            <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-[32px] lg:hidden">
              <Image
                src={images.hero}
                alt="Dubai skyline with the Burj Khalifa at sunset"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* ───────────── Services ───────────── */}
        <section className="relative px-5 py-16 sm:px-8 lg:py-20">
          <div
            aria-hidden="true"
            className={`${styles.dots} absolute left-6 top-8 hidden h-24 w-28 opacity-70 lg:block`}
          />
          <div className="mx-auto max-w-5xl">
            <Eyebrow>Our SEO Services</Eyebrow>
            <h2 className="mx-auto mt-4 max-w-xl text-center text-3xl font-bold leading-tight !text-zinc-900 sm:text-[38px]">
              Comprehensive <span className="text-red-600">SEO</span> Solutions
              for Your Business
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-6 text-zinc-600 sm:text-base">
              From on-page optimization to local SEO, we provide end-to-end SEO
              services to help you dominate search results.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className={`${styles.cardShadow} group rounded-2xl border border-zinc-100 bg-white p-7 transition hover:-translate-y-1`}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600 ring-1 ring-red-100 transition group-hover:bg-red-600 group-hover:text-white">
                    <Icon size={26} strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold !text-zinc-900">
                    {title}
                  </h3>
                  <p className="mt-1.5 max-w-[200px] text-sm leading-6 text-zinc-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── Why choose us ───────────── */}
        <section className="px-5 pb-16 sm:px-8 lg:pb-20">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[radial-gradient(120%_120%_at_80%_30%,#2b3150_0%,#1a1d2e_55%,#14161f_100%)]">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 hidden w-[58%] lg:block"
            >
              <Image
                src={images.whyUs}
                alt=""
                fill
                sizes="58vw"
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,#1a1d2e_0%,rgba(26,29,46,0.55)_40%,rgba(26,29,46,0.1)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_40%,rgba(220,38,38,0.35),transparent_70%)] mix-blend-screen" />
              <div
                className={`${styles.dotsLight} absolute bottom-16 right-10 h-20 w-24 opacity-40`}
              />
            </div>
            <div className="relative max-w-xl px-7 py-12 sm:px-12 lg:py-16">
              <p className="flex items-center gap-3 text-sm font-semibold text-white">
                <span aria-hidden="true" className="h-px w-6 bg-white/80" />
                Why Choose Us?
                <span aria-hidden="true" className="h-px w-6 bg-red-600" />
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-[38px]">
                Drive Real Growth with Our SEO Expertise
              </h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-white/85 sm:text-base">
                We combine strategy, creativity, and data-driven insights to
                deliver powerful SEO results.
              </p>
              <ul className="mt-6 space-y-3">
                {whyUs.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-white sm:text-base"
                  >
                    <CircleCheck
                      size={20}
                      className="shrink-0 fill-red-600 text-[#1a1d2e]"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/about-us"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Learn More <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="relative aspect-[16/9] lg:hidden">
              <Image
                src={images.whyUs}
                alt="SEO analytics dashboard showing traffic growth"
                fill
                sizes="100vw"
                className="object-cover opacity-80"
              />
            </div>
          </div>
        </section>

        {/* ───────────── Process ───────────── */}
        <section
          id="process"
          className="scroll-mt-20 px-5 pb-16 sm:px-8 lg:pb-20"
        >
          <div className="mx-auto max-w-6xl">
            <Eyebrow>Our Process</Eyebrow>
            <h2 className="mt-4 text-center text-3xl font-bold leading-tight !text-zinc-900 sm:text-[38px]">
              Our Simple 3-Step <span className="text-red-600">SEO</span>{" "}
              Process
            </h2>
            <p className="mt-3 text-center text-sm text-zinc-600 sm:text-base">
              A hassle-free process to get you on top of search results.
            </p>
            <ol className="mt-12 grid items-center gap-10 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-4 lg:gap-8">
              {steps.map(({ title, description, icon: Icon }, i) => (
                <li key={title} className="contents">
                  <article
                    className={`${styles.cardShadow} relative rounded-2xl border border-zinc-100 bg-white px-6 pb-7 pt-10 text-center`}
                  >
                    <span className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white ring-4 ring-white">
                      {i + 1}
                    </span>
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
                      <Icon
                        size={30}
                        strokeWidth={1.8}
                        className={i === 1 ? "text-zinc-900" : ""}
                        aria-hidden="true"
                      />
                    </span>
                    <h3 className="mt-4 text-lg font-bold !text-zinc-900">
                      {title}
                    </h3>
                    <p className="mx-auto mt-1 max-w-[190px] text-sm leading-6 text-zinc-600">
                      {description}
                    </p>
                  </article>
                  {i < steps.length - 1 && (
                    <ArrowRight
                      size={22}
                      className="mx-auto hidden text-red-600 md:block"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────── Red CTA banner ───────────── */}
        <section className="px-5 pb-16 sm:px-8 lg:pb-20">
          <div className="relative mx-auto max-w-7xl">
            <div
              aria-hidden="true"
              className={`${styles.dots} absolute -top-5 right-0 h-12 w-24 opacity-60`}
            />
            <div className="relative grid overflow-hidden rounded-[24px] bg-[linear-gradient(90deg,#c81e1e_0%,#e3262b_45%,#dc2626_100%)] shadow-xl shadow-red-600/20 lg:grid-cols-[42%_1fr]">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 hidden w-[42%] lg:block"
              >
                <Image
                  src={images.cta}
                  alt=""
                  fill
                  sizes="42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(200,30,30,0.15)_0%,rgba(200,30,30,0.55)_55%,#c81e1e_100%)]" />
              </div>
              <div className="relative col-start-1 flex flex-col gap-8 px-7 py-10 sm:px-10 md:flex-row md:items-center lg:col-start-2 lg:-ml-[16%] lg:py-12">
                <div className="md:flex-1">
                  <h2 className="text-2xl font-bold leading-tight text-white sm:text-[30px]">
                    Ready to Rank Higher <br className="hidden sm:block" />
                    in Dubai?
                  </h2>
                  <p className="mt-3 text-sm text-white/90">
                    Let&apos;s create a winning SEO strategy for your business.
                  </p>
                  <Link
                    href="/contact-us"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    Get a Free Quote <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
                <ul className="space-y-4 border-white/30 md:border-l md:pl-10">
                  {ctaPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 text-sm text-white"
                    >
                      <CircleCheck
                        size={20}
                        className="shrink-0 fill-white text-red-600"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── Testimonials ───────────── */}
        <section className="px-5 pb-16 sm:px-8 lg:pb-20">
          <div className="mx-auto max-w-7xl">
            <Eyebrow>What Our Clients Say</Eyebrow>
            <h2 className="mt-4 text-center text-3xl font-bold leading-tight !text-zinc-900 sm:text-[38px]">
              Trusted by Businesses in Dubai
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonials.map(({ quote, name, role, avatar }) => (
                <figure
                  key={name}
                  className={`${styles.cardShadow} flex flex-col rounded-2xl border border-zinc-100 bg-white p-7`}
                >
                  <Quote
                    size={26}
                    className="rotate-180 fill-red-600 text-red-600"
                    aria-hidden="true"
                  />
                  <blockquote className="mt-4 flex-1 text-sm leading-6 text-zinc-700">
                    {quote}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <Image
                      src={avatar}
                      alt=""
                      width={52}
                      height={52}
                      className="h-[52px] w-[52px] rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-bold text-zinc-900">{name}</p>
                      <p className="text-xs text-zinc-500">{role}</p>
                      <p
                        className="mt-1 flex gap-0.5 text-amber-400"
                        aria-label="Rated 5 out of 5"
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={13}
                            className="fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div aria-hidden="true" className="mt-8 flex justify-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
            </div>
          </div>
        </section>

        {/* ───────────── FAQ ───────────── */}
        <section className="px-5 pb-16 sm:px-8 lg:pb-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-3xl font-bold leading-tight !text-zinc-900 sm:text-[34px]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-center text-sm text-zinc-600 sm:text-base">
              Find answers to common questions about our SEO services.
            </p>
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] lg:aspect-auto lg:h-[300px]">
                <Image
                  src={images.faq}
                  alt="Dubai downtown skyline"
                  fill
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <form
                  action="https://www.google.com/search"
                  method="get"
                  target="_blank"
                  className="absolute left-1/2 top-1/2 flex w-[80%] -translate-x-1/2 -translate-y-1/2 items-center overflow-hidden rounded-xl bg-white shadow-xl"
                >
                  <Search
                    size={18}
                    className="ml-4 shrink-0 text-zinc-700"
                    aria-hidden="true"
                  />
                  <label htmlFor="dubai-seo-search" className="sr-only">
                    Search
                  </label>
                  <input
                    id="dubai-seo-search"
                    name="q"
                    type="search"
                    defaultValue="SEO in Dubai.."
                    className="min-w-0 flex-1 bg-transparent px-3 py-3.5 text-sm text-zinc-800 outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Search"
                    className="flex h-[50px] w-14 items-center justify-center bg-red-600 text-white transition hover:bg-red-700"
                  >
                    <Search size={20} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                </form>
              </div>
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </section>

        {/* ───────────── Dark CTA band ───────────── */}
        <section className="relative isolate overflow-hidden bg-[#16181f] px-5 py-14 text-center sm:px-8">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 -z-10 h-full w-full"
          >
            <defs>
              <linearGradient id="bandRed" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#ef4444" />
                <stop offset="1" stopColor="#991b1b" />
              </linearGradient>
            </defs>
            <path d="M0,0 L14,0 C8,30 4,60 0,82 Z" fill="url(#bandRed)" />
            <path
              d="M0,100 C6,80 14,70 22,100 Z"
              fill="url(#bandRed)"
              opacity="0.7"
            />
            <path d="M100,0 L88,0 C92,35 96,70 100,90 Z" fill="url(#bandRed)" />
            <path
              d="M100,100 L80,100 C88,88 95,80 100,70 Z"
              fill="url(#bandRed)"
              opacity="0.8"
            />
          </svg>
          <p className="text-sm text-white/90">Let&apos;s Grow Together</p>
          <h2 className="mt-2 text-2xl font-bold leading-tight text-white sm:text-[32px]">
            Get Expert SEO Services in Dubai Today!
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
            Boost your online presence and grow your business with our proven
            SEO strategies.
          </p>
          <Link
            href="/contact-us"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition hover:bg-red-700"
          >
            Get Free Quote <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default DubaiPackagesPage;
