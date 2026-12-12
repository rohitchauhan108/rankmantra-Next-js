import Image from "next/image";
import { Poppins } from "next/font/google";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  ChartColumnIncreasing,
  ChartLine,
  Check,
  CircleCheck,
  Cog,
  FileSearch,
  FileText,
  Languages,
  MapPin,
  Megaphone,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Trophy,
  Wallet,
} from "lucide-react";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import { StructuredData } from "@/components/ui/StructuredData";
import FaqAccordion from "./FaqAccordion";
import LeadForm, { TrackedLink } from "./LeadForm";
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

const phone = { display: "+91 89792 49912", href: "tel:+918979249912" };
const whatsappUrl =
  "https://wa.me/918979249912?text=Hi%20RankMantra%2C%20I%27d%20like%20to%20know%20more%20about%20your%20SEO%20packages%20for%20Dubai%20and%20the%20UAE.";

const stats = [
  { value: "10+", label: "Years in SEO", icon: Trophy },
  { value: "AED 599", label: "Starting / month", icon: Wallet },
  { value: "EN + AR", label: "Bilingual SEO", icon: Languages },
];

const trustPoints = [
  { label: "Serving clients since 2015", icon: BadgeCheck },
  { label: "Dubai, Abu Dhabi & Sharjah", icon: MapPin },
  { label: "English & Arabic SEO", icon: Languages },
  { label: "Monthly ranking reports", icon: CalendarCheck },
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

const starterFeatures = [
  "15 target keywords (English or Arabic)",
  "AI keyword gap & search intent research",
  "On-page optimization of key pages",
  "Technical health fixes & speed checks",
  "Google Business Profile optimization",
  "Monthly keyword ranking report",
];

const growthFeatures = [
  "Everything in AI SEO Starter",
  "Advanced AI SEO & content briefs",
  "E-commerce product & category SEO",
  "Product, Review & FAQ schema",
  "Competitive keyword campaigns",
  "Dedicated SEO account manager",
];

const whyUs = [
  "Affordable plans built for UAE businesses",
  "AI-powered research, reviewed by SEO experts",
  "Transparent monthly reporting",
  "Dedicated support on WhatsApp & email",
];

const steps = [
  {
    title: "Strategy & Analysis",
    description: "We audit your website, keywords and competitors.",
    icon: FileSearch,
  },
  {
    title: "Optimization",
    description: "We implement proven on-page, technical & local SEO.",
    icon: Cog,
  },
  {
    title: "Growth & Reporting",
    description: "We track rankings and report progress every month.",
    icon: ChartColumnIncreasing,
  },
];

const ctaPoints = [
  "Boost Your Website Traffic",
  "Get More Leads & Sales",
  "Stay Ahead of Competitors",
];

const faqs = [
  {
    question: "What does the AED 599 SEO package include?",
    answer:
      "The AI SEO Starter plan covers 15 target keywords in English or Arabic: keyword research, on-page optimization, technical fixes, Google Business Profile optimization and a monthly ranking report.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "Most sites see early movement on lower-competition keywords within 6–8 weeks. Competitive Dubai keywords usually take 3–6 months. We report progress every month so you can see what is improving.",
  },
  {
    question: "Do you offer local SEO services in Dubai?",
    answer:
      "Yes. We optimize your Google Business Profile, local citations and location pages so you show up in Google Maps and 'near me' searches across Dubai, Abu Dhabi, Sharjah and the rest of the UAE.",
  },
  {
    question: "Can you do SEO in Arabic?",
    answer:
      "Yes. We research and optimize keywords in both English and Arabic so you reach every customer searching for your services in the UAE.",
  },
  {
    question: "Do you work with e-commerce stores?",
    answer:
      "Yes. The AI SEO Growth plan is built for online stores on Shopify, WooCommerce and other platforms, with product and category page optimization and a dedicated account manager.",
  },
  {
    question: "What makes your SEO services different?",
    answer:
      "We combine AI-assisted keyword and competitor research with hands-on optimization by our SEO team, work in both English and Arabic, and share clear monthly reports so you always know what you are paying for.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

function Eyebrow({ children }) {
  return (
    <p className="flex items-center justify-center gap-3 text-sm font-semibold text-red-600">
      <span aria-hidden="true" className="h-px w-6 bg-red-600" />
      {children}
      <span aria-hidden="true" className="h-px w-6 bg-red-600" />
    </p>
  );
}

function PrimaryButton({ href = "#quote", children, className = "" }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-red-700 ${className}`}
    >
      {children} <ArrowRight size={16} aria-hidden="true" />
    </a>
  );
}

function WhatsAppButton({ location, className = "", children = "Chat on WhatsApp" }) {
  return (
    <TrackedLink
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      event="whatsapp_click"
      eventParams={{ location }}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition ${className}`}
    >
      <MessageCircle size={17} aria-hidden="true" /> {children}
    </TrackedLink>
  );
}

function FeatureList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-zinc-700">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
            <Check size={13} strokeWidth={3} aria-hidden="true" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function DubaiPackagesPage() {
  return (
    <div
      className={`${poppins.variable} ${styles.page} overflow-hidden bg-white text-zinc-800`}
    >
      <StructuredData id="dubai-seo-faq-schema" schema={faqSchema} />
      <NavBar />
      <main className="pt-16">
        {/* ───────────── Hero + lead form ───────────── */}
        <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#eef2fb_0%,#fbf7f7_60%,#fff_100%)]">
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
            <div className="absolute inset-0 bg-black/10" />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="heroRed" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#ef4444" />
                  <stop offset="1" stopColor="#b91c1c" />
                </linearGradient>
              </defs>
              <path
                d="M0,0 L10,0 C2,22 0,48 10,66 C22,86 48,92 78,100 L0,100 Z"
                fill="#fdfafa"
              />
              <path
                d="M100,14 C86,26 84,48 92,62 C96,70 99,74 100,76 Z"
                fill="url(#heroRed)"
                opacity="0.95"
              />
              <path d="M58,100 C74,94 88,88 100,80 L100,100 Z" fill="url(#heroRed)" />
            </svg>
          </div>

          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:min-h-[680px] lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
            <div className="max-w-[620px]">
              <p className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-sm font-semibold text-zinc-900 ring-1 ring-red-100">
                SEO Packages for Dubai &amp; UAE Businesses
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
                Rank higher on Google, attract high-quality leads and grow your
                sales with affordable, AI-powered SEO, starting at{" "}
                <strong className="font-semibold text-zinc-900">AED 599/month</strong>.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <PrimaryButton href="#packages">View SEO Packages</PrimaryButton>
                <WhatsAppButton
                  location="hero"
                  className="border border-red-300 bg-white text-zinc-900 hover:border-red-600"
                />
              </div>
              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5">
                {stats.map(({ value, label, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3">
                    <Icon size={30} className="text-red-600" strokeWidth={2} aria-hidden="true" />
                    <div>
                      <dt className="sr-only">{label}</dt>
                      <dd className="text-2xl font-bold leading-none text-red-600">{value}</dd>
                      <dd className="mt-1 text-xs text-zinc-500">{label}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            {/* Lead form card */}
            <div
              id="quote"
              className="w-full scroll-mt-24 rounded-3xl border border-white/60 bg-white/20 p-6 shadow-[0_30px_80px_-30px_rgba(24,24,27,0.55)] backdrop-blur-md sm:p-8 lg:ml-auto lg:max-w-[430px]"
            >
              <p className="inline-flex rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                Free · No obligation
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-tight !text-zinc-900">
                Get Your Free SEO Audit
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Find out what&apos;s stopping your website from ranking in Dubai.
              </p>
              <div className="mt-5">
                <LeadForm whatsappUrl={whatsappUrl} />
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── Trust strip ───────────── */}
        <section className="border-y border-zinc-100 bg-white px-5 py-6 sm:px-8">
          <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-4">
            {trustPoints.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center justify-center gap-2.5 text-sm font-medium text-black">
                <Icon size={20} className="shrink-0 text-red-600" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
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
              Comprehensive <span className="text-red-600">SEO</span> Solutions for Your Business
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
                  <h3 className="mt-5 text-lg font-bold !text-zinc-900">{title}</h3>
                  <p className="mt-1.5 max-w-[200px] text-sm leading-6 text-zinc-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── Packages ───────────── */}
        <section
          id="packages"
          className="scroll-mt-20 bg-[linear-gradient(180deg,#fff_0%,#fdf5f5_50%,#fff_100%)] px-5 py-16 sm:px-8 lg:py-20"
        >
          <div className="mx-auto max-w-5xl">
            <Eyebrow>SEO Packages &amp; Pricing</Eyebrow>
            <h2 className="mt-4 text-center text-3xl font-bold leading-tight !text-zinc-900 sm:text-[38px]">
              Choose the Right <span className="text-red-600">SEO</span> Package
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-6 text-zinc-600 sm:text-base">
              Simple, transparent pricing for startups, local businesses and
              growing companies in Dubai and the UAE.
            </p>

            <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
              {/* Starter */}
              <article className="relative flex flex-col rounded-3xl border-2 border-red-600 bg-white p-7 shadow-[0_30px_70px_-35px_rgba(220,38,38,0.55)] sm:p-9">
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-red-600 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  Most Popular · Limited-Time Offer
                </span>
                <h3 className="text-xl font-bold !text-zinc-900">AI SEO Starter</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  For local businesses and service providers building their
                  Google presence.
                </p>
                <div className="mt-6 flex items-end gap-3">
                  <span className="pb-1 text-base text-zinc-400 line-through">AED 799</span>
                  <span className="text-5xl font-bold tracking-tight text-zinc-950">AED 599</span>
                  <span className="pb-1.5 text-sm text-zinc-500">/month</span>
                </div>
                <p className="mt-2 inline-flex w-fit rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  Save AED 200 every month
                </p>
                <div className="my-7 h-px bg-zinc-100" />
                <FeatureList items={starterFeatures} />
                <div className="mt-auto pt-8">
                  <PrimaryButton className="w-full justify-center">
                    Claim AED 599 Offer
                  </PrimaryButton>
                </div>
              </article>

              {/* Growth */}
              <article className="relative flex flex-col overflow-hidden rounded-3xl bg-[radial-gradient(120%_120%_at_80%_0%,#2b3150_0%,#1a1d2e_55%,#14161f_100%)] p-7 text-white sm:p-9">
                <h3 className="text-xl font-bold text-white">AI SEO Growth</h3>
                <p className="mt-2 text-sm leading-6 text-white/75">
                  For e-commerce stores and businesses targeting competitive
                  Dubai &amp; UAE keywords.
                </p>
                <div className="mt-6 flex items-end gap-2">
                  <span className="text-4xl font-bold tracking-tight text-white">Custom</span>
                  <span className="pb-1 text-sm text-white/60">quote</span>
                </div>
                <p className="mt-2 text-xs text-white/60">
                  Priced on website size, competition &amp; goals
                </p>
                <div className="my-7 h-px bg-white/10" />
                <ul className="space-y-3">
                  {growthFeatures.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-6 text-white/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-600 text-white">
                        <Check size={13} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <WhatsAppButton
                    location="growth_package"
                    className="w-full justify-center bg-white text-zinc-900 hover:bg-red-50"
                  >
                    Get a Custom Quote
                  </WhatsAppButton>
                </div>
              </article>
            </div>
            <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-zinc-500">
              <ShieldCheck size={14} className="text-red-600" aria-hidden="true" />
              Free SEO audit with every package · Monthly progress reports included
            </p>
          </div>
        </section>

        {/* ───────────── Why choose us ───────────── */}
        <section className="px-5 py-16 sm:px-8 lg:py-20">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[radial-gradient(120%_120%_at_80%_30%,#2b3150_0%,#1a1d2e_55%,#14161f_100%)]">
            <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
              <Image src={images.whyUs} alt="" fill sizes="58vw" className="object-cover opacity-80" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,#1a1d2e_0%,rgba(26,29,46,0.55)_40%,rgba(26,29,46,0.1)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_40%,rgba(220,38,38,0.35),transparent_70%)] mix-blend-screen" />
              <div className={`${styles.dotsLight} absolute bottom-16 right-10 h-20 w-24 opacity-40`} />
            </div>
            <div className="relative max-w-xl px-7 py-12 sm:px-12 lg:py-16">
              <p className="flex items-center gap-3 text-sm font-semibold text-white">
                <span aria-hidden="true" className="h-px w-6 bg-white/80" />
                Why Choose RankMantra?
                <span aria-hidden="true" className="h-px w-6 bg-red-600" />
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-[38px]">
                Drive Real Growth with Our SEO Expertise
              </h2>
              <p className="mt-5 max-w-md text-sm leading-6 text-white/85 sm:text-base">
                Since 2015 we&apos;ve combined strategy, creativity and
                data-driven insights to deliver SEO results businesses can measure.
              </p>
              <ul className="mt-6 space-y-3">
                {whyUs.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-white sm:text-base">
                    <CircleCheck size={20} className="shrink-0 fill-red-600 text-[#1a1d2e]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <PrimaryButton className="mt-8">Get Free SEO Audit</PrimaryButton>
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
        <section id="process" className="scroll-mt-20 px-5 pb-16 sm:px-8 lg:pb-20">
          <div className="mx-auto max-w-6xl">
            <Eyebrow>Our Process</Eyebrow>
            <h2 className="mt-4 text-center text-3xl font-bold leading-tight !text-zinc-900 sm:text-[38px]">
              Our Simple 3-Step <span className="text-red-600">SEO</span> Process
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
                      <Icon size={30} strokeWidth={1.8} className={i === 1 ? "text-zinc-900" : ""} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold !text-zinc-900">{title}</h3>
                    <p className="mx-auto mt-1 max-w-[210px] text-sm leading-6 text-zinc-600">{description}</p>
                  </article>
                  {i < steps.length - 1 && (
                    <ArrowRight size={22} className="mx-auto hidden text-red-600 md:block" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────── Red CTA banner ───────────── */}
        <section className="px-5 pb-16 sm:px-8 lg:pb-20">
          <div className="relative mx-auto max-w-7xl">
            <div aria-hidden="true" className={`${styles.dots} absolute -top-5 right-0 h-12 w-24 opacity-60`} />
            <div className="relative grid overflow-hidden rounded-[24px] bg-[linear-gradient(90deg,#c81e1e_0%,#e3262b_45%,#dc2626_100%)] shadow-xl shadow-red-600/20 lg:grid-cols-[42%_1fr]">
              <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[42%] lg:block">
                <Image src={images.cta} alt="" fill sizes="42vw" className="object-cover" />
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
                  <a
                    href="#quote"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    Get a Free Quote <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
                <ul className="space-y-4 border-white/30 md:border-l md:pl-10">
                  {ctaPoints.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm text-white">
                      <CircleCheck size={20} className="shrink-0 fill-white text-red-600" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── Real Google reviews ───────────── */}
        <section className="px-5 pb-16 sm:px-8 lg:pb-20">
          <div className="mx-auto max-w-7xl">
            <Eyebrow>What Our Clients Say</Eyebrow>
            <h2 className="mt-4 text-center text-3xl font-bold leading-tight !text-zinc-900 sm:text-[38px]">
              Trusted by Businesses Worldwide
            </h2>
            <p className="mt-3 text-center text-sm text-zinc-600 sm:text-base">
              Verified reviews from our clients on Google.
            </p>
            <div className={`${styles.cardShadow} mt-10 overflow-hidden rounded-3xl border border-zinc-100 bg-white p-2 sm:p-4`}>
              <iframe
                src="https://widgets.sociablekit.com/google-reviews/iframe/25725773"
                title="RankMantra Google reviews"
                loading="lazy"
                className="h-[620px] w-full border-0"
              />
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
              Find answers to common questions about our SEO packages.
            </p>
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-6">
              <div className="relative overflow-hidden rounded-[24px] lg:sticky lg:top-24">
                <div className="relative aspect-[4/3] lg:aspect-auto lg:h-[380px]">
                  <Image
                    src={images.faq}
                    alt="Dubai downtown skyline"
                    fill
                    sizes="(min-width:1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-lg font-bold text-white">Still have questions?</p>
                  <p className="mt-1 text-sm text-white/80">
                    Talk to an SEO expert. We usually reply within minutes.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <WhatsAppButton
                      location="faq"
                      className="bg-white !px-5 !py-2.5 text-zinc-900 hover:bg-red-50"
                    >
                      WhatsApp Us
                    </WhatsAppButton>
                    <TrackedLink
                      href={phone.href}
                      event="phone_click"
                      eventParams={{ location: "faq" }}
                      className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                    >
                      <Phone size={16} aria-hidden="true" /> Call Now
                    </TrackedLink>
                  </div>
                </div>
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
            <path d="M0,100 C6,80 14,70 22,100 Z" fill="url(#bandRed)" opacity="0.7" />
            <path d="M100,0 L88,0 C92,35 96,70 100,90 Z" fill="url(#bandRed)" />
            <path d="M100,100 L80,100 C88,88 95,80 100,70 Z" fill="url(#bandRed)" opacity="0.8" />
          </svg>
          <p className="text-sm text-white/90">Let&apos;s Grow Together</p>
          <h2 className="mt-2 text-2xl font-bold leading-tight text-white sm:text-[32px]">
            Get Expert SEO Services in Dubai Today!
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
            Start with our AED 599/month package and take the first step
            towards better rankings and more quality leads.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <PrimaryButton>Get Free SEO Audit</PrimaryButton>
            <WhatsAppButton
              location="footer_cta"
              className="border border-white/40 text-white hover:bg-white/10"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default DubaiPackagesPage;
