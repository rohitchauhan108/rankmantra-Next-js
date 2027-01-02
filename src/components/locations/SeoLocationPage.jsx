import Link from 'next/link'
import Image from 'next/image'
import NavBar from '@/components/ui/NavBar'
import Footer from '@/components/ui/Footer'
import { StructuredData } from '@/components/ui/StructuredData'
import LocationFaqs from './LocationFaqs'

const commonServices = [
  ['Technical SEO', 'Crawl, indexing, site speed, Core Web Vitals and site architecture, delivered as a prioritised fix list your developers can act on.'],
  ['On-page SEO and content', 'Page-by-page optimisation and useful content built around the searches your customers make.'],
  ['Local SEO', 'Google Business Profile, local landing pages and relevant directories for the places you serve.'],
  ['E-commerce SEO', 'Category, product and collection page optimisation for Shopify and WordPress stores, with product structured data.'],
  ['Link building', 'Relevant editorial links earned steadily, with no spam networks or risky shortcuts.'],
  ['Analytics and reporting', 'Google Analytics and Search Console reporting that connects organic traffic to enquiries and revenue.'],
]

// Country-specific high-res Unsplash images added strictly for visual design
const marketImages = {
  uk: {
    hero: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1470&auto=format&fit=crop', // London skyline
    alt: 'London skyline for UK SEO services',
    cta: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?q=80&w=1471&auto=format&fit=crop', // Big Ben / Westminster
  },
  us: {
    hero: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1470&auto=format&fit=crop', // New York City
    alt: 'New York City skyline for US SEO services',
    cta: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=1470&auto=format&fit=crop', // US city street/skyline
  },
  uae: {
    hero: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1470&auto=format&fit=crop', // Dubai skyline
    alt: 'Dubai skyline for UAE SEO services',
    cta: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1470&auto=format&fit=crop', // Burj Al Arab / Dubai
  },
}

const marketData = {
  uk: {
    name: 'United Kingdom',
    shortName: 'UK',
    path: '/uk/seo-services/',
    locale: 'en-GB',
    title: 'SEO Services UK | Affordable SEO Agency | RankMantra',
    description: 'RankMantra delivers technical, local and e-commerce SEO for UK businesses, with clear monthly reporting. Book your free SEO audit today.',
    heading: 'SEO Services for UK Businesses:',
    headingHighlight: 'More Enquiries, Not Just More Traffic',
    intro: 'Search engine optimisation for UK small businesses, online shops and service firms. We plan around how people in Britain actually search, fix what is holding your site back, and report on enquiries and revenue in plain English every month.',
    why: [
      'Strategy before spend. We agree the keywords, pages and goals that matter before any budget is committed.',
      'Plain-English reporting. Each month you see rankings, traffic, enquiries and exactly what we did.',
      'One team across channels. SEO, PPC, social media and web development work together instead of in silos.',
      'Hours that overlap with yours. Our Dehradun team overlaps with UK mornings and early afternoons.',
    ],
    services: [
      ...commonServices.slice(0, 4),
      ['Link building and digital PR', 'Relevant editorial links built steadily, with no spam networks and no shortcuts.'],
      ['Reporting and analytics', 'GA4 and Search Console reporting set up with UK GDPR and PECR in mind.'],
    ],
    market: [
      'UK spelling and vocabulary, including the terms customers actually use.',
      'Town, city and county modifiers, plus mobile “near me” searches.',
      'Tracking and cookie banners configured with UK GDPR and PECR in mind.',
      'Clear pricing and reports in pounds, with no currency surprises.',
    ],
    audience: 'Our UK SEO work suits small and mid-sized businesses in professional services, healthcare, education, trades, e-commerce and hospitality.',
    pricing: 'Our UK SEO packages start from a scoped monthly quote. Every package includes a technical audit, keyword mapping, on-page optimisation and monthly reporting.',
    process: 'We audit your site, map keywords to priority pages, fix technical and on-page issues, build useful content and local signals, then report and refine every month.',
    faq: [
      ['How much do SEO services cost in the UK?', 'Cost depends on competition, site size and the content and link work needed. A free audit gives you a scoped quote based on your actual site.'],
      ['How long does SEO take to work?', 'Most businesses see steady gains within three to six months. Technical fixes can show an impact sooner, while competitive terms take longer.'],
      ['Can a team based in India do SEO for UK businesses?', 'Yes. RankMantra is based in Dehradun, India, works with overseas clients, researches UK search results and writes content in British English.'],
      ['Do you offer local SEO for businesses with several UK locations?', 'Yes. We can build location-specific pages and Google Business Profile support for each place where you genuinely operate.'],
    ],
    cta: 'Get My Free UK SEO Audit',
  },
  us: {
    name: 'United States',
    shortName: 'US',
    path: '/us/seo-services/',
    locale: 'en-US',
    title: 'SEO Company USA | Affordable SEO Services | RankMantra',
    description: 'RankMantra helps US businesses rank higher on Google with technical, local and ecommerce SEO and transparent reporting. Get your free SEO audit.',
    heading: 'SEO Company for US Businesses:',
    headingHighlight: 'Rank Higher on Google and Turn Searches Into Customers',
    intro: 'Search engine optimization for US small and mid-sized businesses, online stores and local service providers. A clear strategy, transparent monthly reporting and a team that keeps your SEO moving while your day is over.',
    why: [
      'Plan first, spend second. We map the keywords and pages that can realistically win before you commit budget.',
      'Reporting you can read. Every month you get rankings, traffic, leads and clear next steps.',
      'Your day ends, ours begins. Dehradun is 10 to 12 hours ahead of the US, so work moves overnight.',
      'One team, every channel. SEO, PPC, social media and web development under one roof.',
    ],
    services: commonServices.map(([title, text]) => [title === 'On-page SEO and content' ? 'On-page SEO and content' : title.replace('prioritised', 'prioritized'), text.replace('optimisation', 'optimization').replace('optimise', 'optimize')]),
    market: [
      'US spelling and terms, researched from the language American customers use.',
      'National and local targeting with city, metro and state pages where appropriate.',
      'Pages and tracking built with accessibility and state privacy requirements in mind.',
      'Quotes and reports in US dollars.',
    ],
    audience: 'We work best with local service businesses, medical and dental practices, professional services firms and online stores.',
    pricing: 'Our SEO packages for US businesses start from a scoped monthly quote. Each package includes a technical audit, keyword mapping, on-page optimization and monthly reporting.',
    process: 'We start with a free audit, create a national and local keyword map, ship quick technical wins, publish and promote high-value content, then review progress monthly.',
    faq: [
      ['How much does SEO cost for a US business?', 'Pricing depends on competition, site size and the content and link work needed. The free audit gives you a scoped quote based on your actual site.'],
      ['How long does SEO take to show results?', 'Most sites see steady gains within three to six months. Technical fixes can help sooner, while competitive keywords take longer.'],
      ['Is it safe to hire an SEO company based outside the US?', 'Yes, when the work is transparent. You keep ownership of your website and analytics accounts, receive reports and approve major changes.'],
      ['Can you handle national and local SEO together?', 'Yes. We separate national terms from city and state targets so local pages support broader rankings instead of competing with them.'],
    ],
    cta: 'Get My Free SEO Audit',
  },
  uae: {
    name: 'United Arab Emirates',
    shortName: 'UAE',
    path: '/uae/seo-services/',
    locale: 'en-AE',
    title: 'SEO Services Dubai & UAE | SEO Agency | RankMantra',
    description: 'RankMantra provides SEO services for businesses in Dubai, Abu Dhabi and across the UAE, in English with Arabic search research. Free SEO audit.',
    heading: 'SEO Company in Dubai & UAE:',
    headingHighlight: 'Get Found by Customers Searching in English and Arabic',
    intro: 'Search engine optimisation for businesses in Dubai, Abu Dhabi, Sharjah and across the UAE, from real estate and hospitality to clinics and online stores. A clear plan, honest reporting and fast answers when you need them.',
    why: [
      'A near-identical working day. Dubai is 1.5 hours behind Dehradun, so calls and approvals happen within the same business day.',
      'Quick answers on WhatsApp for questions, approvals and updates.',
      'Strategy before spend. We agree the keywords, pages and goals that matter before budget is committed.',
      'Honest monthly reporting on rankings, traffic, enquiries and what we did.',
    ],
    services: [
      ...commonServices.slice(0, 4),
      ['Arabic and bilingual SEO', 'Arabic keyword research and an English and Arabic site structure with correct hreflang.'],
      ['Regional link building', 'Relevant regional and industry links earned steadily without spam tactics.'],
    ],
    market: [
      'English and Arabic search research, with a structure prepared for both languages.',
      'Mobile and WhatsApp-first enquiry paths for customers on the move.',
      'District-level intent for areas such as Downtown, Business Bay, JLT and Dubai Marina.',
      'Quotes and reports in dirhams, with analytics and consent planned carefully.',
    ],
    audience: 'Our UAE SEO work suits real estate, hospitality, tourism, healthcare, e-commerce, education and automotive businesses.',
    pricing: 'Our UAE SEO packages start from a scoped monthly quote. Every package includes a technical audit, keyword mapping, on-page optimisation and monthly reporting.',
    process: 'We audit your site, research English and Arabic keywords, fix technical issues, build local content and signals around seasonal demand, then refine the plan with monthly reporting and WhatsApp check-ins.',
    faq: [
      ['How much do SEO services cost in Dubai and the UAE?', 'Cost depends on competition, site size and whether you need English only or English and Arabic. The free audit gives you a scoped quote.'],
      ['How long does SEO take to work in the UAE?', 'Most businesses see steady gains within three to six months. Competitive sectors such as real estate and healthcare can take longer.'],
      ['Do you offer Arabic SEO?', 'We research Arabic search terms and plan an English and Arabic structure with correct hreflang and right-to-left support. Native-speaking writers handle Arabic copy.'],
      ['Can a team based in India rank my business in Dubai?', 'Yes. RankMantra is based in Dehradun, just 1.5 hours ahead of Dubai, and plans around UAE search results and local intent.'],
    ],
    cta: 'Get My Free SEO Audit',
  },
}

function locationSchema(data) {
  const url = `https://rankmantra.com${data.path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: data.title, description: data.description, inLanguage: data.locale },
      { '@type': 'Service', '@id': `${url}#service`, name: `SEO services for ${data.name}`, provider: { '@id': 'https://rankmantra.com/#organization' }, areaServed: { '@type': 'Country', name: data.name } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rankmantra.com/' }, { '@type': 'ListItem', position: 2, name: data.name, item: url }, { '@type': 'ListItem', position: 3, name: 'SEO Services', item: url }] },
      { '@type': 'FAQPage', mainEntity: data.faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
    ],
  }
}

function CheckIcon({ className = 'h-4 w-4 text-red-600' }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
    </svg>
  )
}

export function SeoLocationPage({ market }) {
  const data = marketData[market]
  const img = marketImages[market]

  return (
    <>
      <StructuredData id={`${market}-seo-structured-data`} schema={locationSchema(data)} />
      <div className="seo-page bg-white text-zinc-900">
        <NavBar />
        <main className="pt-16">
          {/* 1. HERO SECTION (No form, split layout with country image) */}
          <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-red-50/40">
            {/* Subtle red geometric accent on the right */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-red-600/10 blur-3xl" />

            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
                  <span>RankMantra · SEO {data.shortName}</span>
                </div>

                <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-zinc-900 md:text-5xl lg:text-[52px]">
                  {data.heading} <span className="text-red-600">{data.headingHighlight}</span>
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
                  {data.intro}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition hover:bg-red-700"
                  >
                    {data.cta}
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="/seo-package"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-7 py-3.5 text-sm font-bold text-zinc-800 transition hover:border-zinc-900 hover:bg-zinc-900 hover:text-white"
                  >
                    View SEO Packages
                  </Link>
                </div>

                {/* Compact Trust Badges Row */}
                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-zinc-200 pt-6 text-sm font-medium text-zinc-600">
                  <span className="flex items-center gap-2">
                    <CheckIcon />
                    Digital marketing since 2015
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckIcon />
                    150+ brands served
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckIcon />
                    Clients across India and overseas
                  </span>
                </div>
              </div>

              {/* Right Country Visual (No Form) */}
              <div className="relative lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-zinc-200/80 shadow-2xl shadow-zinc-900/10 lg:aspect-[4/5]">
                  <Image
                    src={img.hero}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-4 backdrop-blur-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                      Built for {data.name}
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-800">
                      {data.audience}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. SERVICES SECTION (Left 2-col cards + Right Google SERP visual card) */}
          <section className="px-6 py-20 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="grid items-center gap-14 lg:grid-cols-12">
                {/* Left Content */}
                <div className="lg:col-span-7">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                    <span className="inline-block h-px w-6 bg-red-600" />
                    Our SEO Services
                  </p>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
                    SEO services for <span className="text-red-600">the {data.shortName} market</span>
                  </h2>

                  <div className="mt-10 grid gap-5 sm:grid-cols-2">
                    {data.services.map(([title, text], idx) => (
                      <article
                        key={title}
                        className="group rounded-2xl border border-zinc-200/80 bg-white p-6 transition hover:border-red-200 hover:shadow-md"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-sm font-bold text-red-600">
                          0{idx + 1}
                        </div>
                        <h3 className="mt-4 text-lg font-bold text-zinc-900">{title}</h3>
                        <p className="mt-2 text-sm leading-6 text-zinc-600">{text}</p>
                      </article>
                    ))}
                  </div>
                </div>

                {/* Right Built-for-Market Card styled like the screenshot showcase */}
                <div className="lg:col-span-5">
                  <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm sm:p-8">
                    <div className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-500 shadow-sm">
                      <span className="text-red-600">●</span>
                      <span>seo services {data.shortName.toLowerCase()}</span>
                    </div>

                    <div className="mt-6 rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-xs font-bold text-white">
                          1
                        </span>
                        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                          {data.shortName} Search Focus
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-bold text-zinc-900">
                        Built for how {data.shortName} searches
                      </h3>
                      <ul className="mt-5 space-y-3.5 text-sm leading-6 text-zinc-600">
                        {data.market.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-1 shrink-0 rounded-full bg-red-50 p-0.5">
                              <CheckIcon className="h-3.5 w-3.5 text-red-600" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. PRICING & PACKAGES SECTION */}
          <section className="bg-zinc-50 px-6 py-20 lg:py-24">
            <div className="mx-auto max-w-4xl text-center">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                <span className="inline-block h-px w-6 bg-red-600" />
                SEO Packages & Pricing
                <span className="inline-block h-px w-6 bg-red-600" />
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
                SEO packages <span className="text-red-600">and pricing</span>
              </h2>

              <div className="mt-10 rounded-3xl border border-zinc-200 bg-white p-8 text-left shadow-sm sm:p-10">
                <div className="grid items-center gap-8 md:grid-cols-12">
                  <div className="md:col-span-8">
                    <p className="text-lg leading-8 text-zinc-700">{data.pricing}</p>
                    <p className="mt-4 text-sm text-zinc-500">{data.audience}</p>
                  </div>
                  <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
                    <Link
                      href="/seo-package"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-red-700 md:w-auto"
                    >
                      Compare SEO packages →
                    </Link>
                    <Link
                      href="/contact-us"
                      className="inline-flex w-full items-center justify-center rounded-lg border border-zinc-200 px-6 py-3 text-sm font-bold text-zinc-800 transition hover:bg-zinc-100 md:w-auto"
                    >
                      {data.cta}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. WHY CHOOSE RANKMANTRA (Dark rounded banner card like screenshot) */}
          <section className="px-6 py-20 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="relative overflow-hidden rounded-3xl bg-zinc-950 p-8 text-white shadow-2xl sm:p-12 lg:p-16">
                <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-red-600/25 blur-3xl" />

                <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                      <span className="inline-block h-px w-6 bg-red-400" />
                      Why Choose RankMantra?
                    </p>
                    <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                      Why {data.shortName} businesses <span className="text-red-500">choose RankMantra</span>
                    </h2>

                    <div className="mt-8 space-y-4">
                      {data.why.map((item) => (
                        <div key={item} className="flex items-start gap-3">
                          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-600">
                            <CheckIcon className="h-3 w-3 text-white" />
                          </span>
                          <p className="text-base leading-7 text-zinc-200">{item}</p>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact-us"
                      className="mt-9 inline-flex items-center gap-2 rounded-lg bg-red-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-red-700"
                    >
                      {data.cta} →
                    </Link>
                  </div>

                  <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 lg:col-span-5 lg:block">
                    <Image
                      src={img.cta}
                      alt={img.alt}
                      fill
                      className="object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/70 to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. PROCESS SECTION */}
          <section className="px-6 py-12 lg:py-16">
            <div className="mx-auto max-w-4xl text-center">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                <span className="inline-block h-px w-6 bg-red-600" />
                Our Process
                <span className="inline-block h-px w-6 bg-red-600" />
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
                How our {data.shortName} <span className="text-red-600">SEO process works</span>
              </h2>
              <p className="mt-6 text-lg leading-8 text-zinc-600">{data.process}</p>
              <p className="mt-4 leading-7 text-zinc-500">
                Most campaigns need three to six months to build steady results, depending on competition and the starting state of the site. We set honest targets and report progress every month.
              </p>
            </div>
          </section>

          {/* 6. MID-PAGE RED BANNER CTA (with country image) */}
          <section className="px-6 py-12">
            <div className="mx-auto max-w-6xl">
              <div className="relative overflow-hidden rounded-3xl bg-red-600 px-8 py-12 text-white shadow-xl sm:px-14">
                <Image
                  src={img.cta}
                  alt={img.alt}
                  fill
                  className="object-cover opacity-20 mix-blend-luminosity"
                />
                <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                  <div className="max-w-xl">
                    <h2 className="text-2xl font-extrabold md:text-3xl">
                      Ready to improve your search visibility?
                    </h2>
                    <p className="mt-2 text-red-50">
                      Tell us about your website and goals. We will send a clear report on what to fix first.
                    </p>
                  </div>
                  <Link
                    href="/contact-us"
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-red-600 shadow-sm transition hover:bg-zinc-100"
                  >
                    Get your free SEO audit →
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 7. FAQ SECTION (Left image card + Right accordion) */}
          <section className="bg-zinc-50 px-6 py-20 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <div className="text-center">
                <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">
                  {data.shortName} <span className="text-red-600">SEO FAQs</span>
                </h2>
              </div>

              <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
                {/* Left Image Card */}
                <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl shadow-md lg:col-span-5 lg:block lg:aspect-[4/5]">
                  <Image
                    src={img.hero}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-xl font-bold">Ready to improve your search visibility?</h3>
                    <p className="mt-2 text-sm text-zinc-200">
                      Tell us about your website and goals. We will send a clear report on what to fix first.
                    </p>
                    <Link
                      href="/contact-us"
                      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-700"
                    >
                      Get your free SEO audit
                    </Link>
                  </div>
                </div>

                {/* Right Accordion */}
                <LocationFaqs faqs={data.faq} />
              </div>
            </div>
          </section>

          {/* 8. FINAL DARK CTA */}
          <section className="relative overflow-hidden bg-zinc-950 px-6 py-20 text-center text-white">
            <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full bg-red-600/20 blur-3xl" />
            <div className="relative z-10 mx-auto max-w-3xl">
              <h2 className="text-3xl font-extrabold md:text-4xl">
                Ready to improve <span className="text-red-500">your search visibility?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-zinc-300">
                Tell us about your website and goals. We will send a clear report on what to fix first.
              </p>
              <Link
                href="/contact-us"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-red-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700"
              >
                Get your free SEO audit →
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}