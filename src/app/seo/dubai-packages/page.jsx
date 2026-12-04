import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Check,
  Globe2,
  MapPin,
  Search,
  Settings2,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import NavBar from "@/components/ui/NavBar";
import Footer from "@/components/ui/Footer";
import FaqAccordion from "./FaqAccordion";

export const metadata = {
  title: "SEO Packages Dubai & UAE from AED 599 | RankMantra",
  description:
    "Grow your business with affordable, AI-powered SEO services in Dubai and across the UAE. Explore RankMantra SEO packages starting at AED 599/month.",
  alternates: {
    canonical: "https://rankmantra.com/seo/dubai-packages/",
  },
};

const benefits = [
  {
    title: "Affordable SEO Packages",
    description: "Professional SEO services starting at just AED 599/month.",
    icon: BarChart3,
  },
  {
    title: "AI-Powered SEO",
    description: "Smart keyword research and advanced SEO optimization.",
    icon: Sparkles,
  },
  {
    title: "Local SEO Expertise",
    description:
      "Reach customers in Dubai, Abu Dhabi, Sharjah, and across the UAE.",
    icon: MapPin,
  },
  {
    title: "English & Arabic SEO",
    description: "Connect with customers searching in both languages.",
    icon: Globe2,
  },
  {
    title: "Transparent Reporting",
    description:
      "Track keyword rankings and SEO progress with monthly reports.",
    icon: Search,
  },
  {
    title: "Dedicated Support",
    description: "Get clear updates and assistance whenever you need them.",
    icon: Settings2,
  },
];

const services = [
  {
    title: "Technical SEO",
    description:
      "Improve website health, indexing, loading speed, and technical performance.",
    icon: Settings2,
  },
  {
    title: "On-Page SEO",
    description:
      "Optimize website pages, titles, meta descriptions, headings, and content.",
    icon: Search,
  },
  {
    title: "Keyword Research",
    description:
      "Discover valuable keywords and search opportunities for your business.",
    icon: BarChart3,
  },
  {
    title: "Local SEO",
    description:
      "Optimize your Google Business Profile and improve visibility in local searches.",
    icon: MapPin,
  },
  {
    title: "AI SEO Optimization",
    description:
      "Use AI-powered research and optimization strategies to improve search visibility.",
    icon: Sparkles,
  },
  {
    title: "E-commerce SEO",
    description:
      "Optimize product pages, category pages, and site structure to attract buyers.",
    icon: ShoppingBag,
  },
];

const starterFeatures = [
  "15 target keywords (English or Arabic)",
  "AI SEO keyword gap & search intent research",
  "On-page optimization of key pages",
  "Technical health fixes & speed checks",
  "Google Business Profile optimization",
  "Monthly keyword ranking report",
];

const growthFeatures = [
  "Advanced AI SEO optimization & content briefs",
  "E-commerce product & category SEO",
  "Product, Review & FAQ schema implementation",
  "Dedicated SEO support manager",
  "Advanced optimization for competitive keywords",
  "Customized growth strategy",
];

const steps = [
  {
    number: "01",
    title: "Website Analysis",
    description:
      "We review your website, existing SEO performance, and competitors.",
  },
  {
    number: "02",
    title: "Keyword Research",
    description:
      "We identify relevant keywords and opportunities for your business.",
  },
  {
    number: "03",
    title: "SEO Implementation",
    description:
      "We optimize your website, improve technical issues, and work on search visibility.",
  },
  {
    number: "04",
    title: "Monitor & Improve",
    description:
      "We track keyword rankings, analyze progress, and share monthly reports.",
  },
];

const faqs = [
  {
    question: "What does the AED 599 SEO package include?",
    answer:
      "The Starter plan covers 15 target keywords with AI-assisted SEO: keyword research, on-page optimisation, technical fixes and a monthly ranking report.",
  },
  {
    question: "How fast will my website rank in the UAE?",
    answer:
      "Most sites see early movement on lower-competition keywords within 6–8 weeks. Competitive Dubai keywords usually take 3–6 months. We report progress every month.",
  },
  {
    question: "What is AI SEO?",
    answer:
      "We use AI tools to find keyword gaps, cluster search intent and draft optimised content faster, then our SEO team reviews every change so your pages read well for people, Google and AI answer engines.",
  },
  {
    question: "Do you work with e-commerce stores?",
    answer:
      "Yes. The Growth plan is built for online stores on Shopify, WooCommerce and other platforms, with product and category page optimisation and a dedicated support contact.",
  },
];

const whatsappUrl =
  "https://wa.me/918979249912?text=Hi%20RankMantra%2C%20I%27d%20like%20to%20know%20more%20about%20your%20SEO%20packages%20for%20Dubai%20and%20the%20UAE.";

function SectionHeading({ eyebrow, children, description, light = false }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-bold uppercase tracking-[0.2em] ${
            light ? "text-red-200" : "text-red-600"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl font-bold leading-tight sm:text-4xl ${
          light ? "text-white" : "text-zinc-900"
        }`}
      >
        {children}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-7 sm:text-lg ${
            light ? "text-white/75" : "text-zinc-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function DubaiPackagesPage() {
  return (
    <div className="overflow-hidden bg-white text-zinc-800">
      <NavBar />
      <main className="pt-16">
        <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-[#f7f3f0] px-5 py-20 sm:min-h-[680px] sm:px-8">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Image
              src="/dubai-packages.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(247,243,240,0.72)_0%,rgba(255,255,255,0.82)_72%,#fff_100%)]" />
          </div>
          {/* <div
            aria-hidden="true"
            className="absolute -right-32 top-12 -z-10 h-96 w-96 rounded-full border-[55px] border-white/60 sm:right-[8%] sm:top-16 sm:h-[480px] sm:w-[480px]"
          /> */}
          <div className="mx-auto w-full max-w-5xl text-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-red-600 sm:text-sm">
              RankMantra · SEO Services in Dubai & UAE
            </p>
            <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl md:text-6xl lg:text-7xl">
              Grow Your Business with Expert{" "}
              <span className="text-red-600">SEO Services</span> in Dubai
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
              Get your business found on Google. Rank higher, attract more
              customers, and generate quality leads with affordable, AI-powered
              SEO solutions for Dubai and UAE businesses.
            </p>
            <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-zinc-500 sm:text-base">
              We combine smart SEO strategies, keyword research, technical
              optimization, and local SEO to improve your online visibility.
            </p>
            <p className="mt-7 text-lg font-bold text-zinc-900 sm:text-xl">
              Starting at <span className="text-red-600">AED 599/month</span>
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition hover:-translate-y-0.5 hover:bg-red-700 sm:px-7"
              >
                Get Started Today <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a
                href="#packages"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white/80 px-6 py-3.5 text-sm font-bold text-zinc-800 transition hover:border-zinc-900 sm:px-7"
              >
                View SEO Packages <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="mt-7 text-xs font-medium tracking-wide text-zinc-500 sm:text-sm">
              Affordable SEO <span className="mx-2 text-red-500">•</span>
              AI-Powered Strategies <span className="mx-2 text-red-500">•</span>
              Transparent Reporting
            </p>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            {/* Left Side Content */}
            <div className="text-left">
              <p className="mb-3 inline-block px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                Why choose RankMantra?
              </p>
              <h2 className="text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
                SEO That <span className="text-red-700">Focuses on Your</span>{" "}
                Business <span className="text-red-700">Growth</span>
              </h2>
              {/* Left-aligned decorative line under heading */}
              <div className="mt-4 flex items-start justify-start">
              </div>
              <p className="mt-5 leading-7 text-zinc-600">
                We help businesses improve their Google visibility through
                practical SEO strategies designed around their goals and target
                customers.
              </p>
              <a
                href="#packages"
                className="mt-6 inline-flex items-center gap-2 font-bold text-red-600 hover:text-red-700"
              >
                Explore affordable packages <ArrowRight size={16} />
              </a>
            </div>

            {/* Right Side Cards */}
            <div className="grid gap-6 pt-4 sm:grid-cols-2 sm:gap-6">
              {benefits.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="relative rounded-2xl border border-red-600 bg-white p-5 pt-8 shadow-[0_8px_30px_-20px_rgba(24,24,27,0.35)]"
                >
                  <span className="absolute -left-4 -top-4 flex h-12 w-12 items-center justify-center rounded-full border-[5px] border-white bg-red-600 text-white shadow-sm">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-zinc-900">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#faf9f8] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Our SEO services"
              description="A practical set of SEO services to build your visibility and bring the right customers to your website."
            >
              Everything Your Website Needs to Rank Better
            </SectionHeading>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="group rounded-2xl border border-red-300 bg-white p-6 transition hover:-translate-y-1 hover:border-red-100 hover:shadow-xl hover:shadow-zinc-900/5"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-zinc-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="packages"
          className="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="SEO packages & pricing"
              description="Affordable SEO solutions for startups, local businesses, and growing companies in Dubai and the UAE."
            >
              Choose the Right SEO Package for Your Business
            </SectionHeading>
            <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-2 lg:gap-6">
              <article className="relative flex flex-col rounded-3xl border-2 border-red-600 bg-white p-6 shadow-[0_22px_60px_-32px_rgba(220,38,38,0.38)] sm:p-8">
                <span className="absolute -top-3 left-6 rounded-full bg-red-600 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                  Limited-Time Offer
                </span>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-red-600">
                  Package 01
                </p>
                <h3 className="mt-2 text-2xl font-bold text-zinc-900">
                  AI SEO Starter
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Ideal for local businesses and service providers looking to
                  establish their Google presence.
                </p>
                <div className="mt-6 flex items-end gap-3">
                  <span className="text-sm text-zinc-400 line-through">
                    AED 799
                  </span>
                  <span className="text-4xl font-bold tracking-tight text-zinc-950">
                    AED 599
                  </span>
                  <span className="pb-1 text-sm text-zinc-500">/month</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-green-700">
                  Save AED 200
                </p>
                <div className="my-6 h-px bg-zinc-100" />
                <p className="text-sm font-bold text-zinc-900">
                  What&apos;s included:
                </p>
                <ul className="mt-4 space-y-3">
                  {starterFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-6 text-zinc-600"
                    >
                      <Check
                        size={17}
                        className="mt-0.5 shrink-0 text-red-600"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact-us"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  Claim AED 599 Offer <ArrowRight size={16} />
                </Link>
              </article>

              <article className="flex flex-col rounded-3xl border border-zinc-200 bg-[#faf9f8] p-6 sm:p-8">
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-red-600">
                  Package 02
                </p>
                <h3 className="mt-2 text-2xl font-bold text-zinc-900">
                  AI SEO Growth
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Designed for e-commerce stores and businesses targeting
                  competitive Dubai and UAE keywords.
                </p>
                <p className="mt-6 text-sm font-semibold text-zinc-500">
                  Custom Pricing – Get Your Quote
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-900">
                  Everything in AI SEO Starter, plus:
                </p>
                <div className="my-6 h-px bg-zinc-200" />
                <ul className="space-y-3">
                  {growthFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-6 text-zinc-600"
                    >
                      <Check
                        size={17}
                        className="mt-0.5 shrink-0 text-red-600"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3.5 text-sm font-bold text-zinc-900 transition hover:border-red-600 hover:text-red-600"
                >
                  Get Custom Pricing on WhatsApp <ArrowRight size={16} />
                </a>
              </article>
            </div>
            <p className="mt-5 text-center text-xs leading-5 text-zinc-500">
              Final pricing depends on website size, competition, and SEO
              requirements.
            </p>
          </div>
        </section>

        <section className="bg-zinc-950 px-5 py-16 text-white sm:px-8 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="How we work"
              description="A clear, collaborative process that keeps your SEO focused on meaningful progress."
              light
            >
              Your SEO Journey Starts Here
            </SectionHeading>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 pt-8"
                >
                  <p className="absolute -left-4 -top-4 flex h-11 w-11 items-center justify-center rounded-full border-[5px] border-black bg-white text-sm font-bold tracking-[0.18em] text-black">
                    {step.number}
                  </p>
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#faf9f8] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-4xl">
            <SectionHeading eyebrow="FAQs">
              Frequently Asked Questions About Our SEO Packages
            </SectionHeading>
            <FaqAccordion faqs={faqs} />
          </div>
        </section>

        <section className="relative overflow-hidden bg-red-600 px-5 py-16 text-center text-white sm:px-8 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-28 h-72 w-72 rounded-full border-[38px] border-white/10"
          />
          <div className="relative mx-auto max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-100">
              Let&apos;s grow together
            </p>
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
              Ready to Grow Your Business on Google?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/85">
              Give your business the online visibility it deserves. Start with
              our affordable AED 599 SEO package and take the first step towards
              better rankings, more visibility, and quality leads.
            </p>
            <p className="mt-6 font-bold">Get Your Free SEO Consultation</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact-us"
                className="rounded-full bg-white px-6 py-3.5 text-sm font-bold text-red-700 transition hover:bg-red-50"
              >
                Claim Your AED 599 Offer
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/60 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Chat on WhatsApp
              </a>
            </div>
            <p className="mt-5 text-xs leading-5 text-white/75">
              Tell us about your website and business goals. Our team will help
              you choose the right SEO package.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default DubaiPackagesPage;
