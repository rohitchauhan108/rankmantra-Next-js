import Link from 'next/link'
import Image from 'next/image'
import NavBar from '@/components/ui/NavBar'
import Footer from '@/components/ui/Footer'
import BlogFaqs from '@/components/blog/BlogFaqs'
import { ArticleSection as Section, BackLink, BlogCta, Eyebrow, TwoTone } from '@/components/blog/BlogUi'
import { StructuredData } from '@/components/ui/StructuredData'

export const metadata = {
  title: 'Local SEO Checklist for Small Businesses in Dehradun (2027)',
  description:
    'A simple 2027 local SEO checklist for Dehradun businesses: Google Business Profile, NAP, service pages, reviews and tracking, from the Rank Mantra SEO team.',
  alternates: { canonical: 'https://rankmantra.com/blog/local-seo-checklist-dehradun/' },
}

const articleUrl = 'https://rankmantra.com/blog/local-seo-checklist-dehradun/'
const articleTitle = 'Local SEO Checklist for Small Businesses in Dehradun (2027)'
const heroImage = '/blogs/blog6.webp'
const linkClass =
  'font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600'
const listClass = 'list-disc space-y-3 pl-6 marker:text-red-600'

const checklist = [
  { title: 'Google profile', points: ['Right category', 'Services, hours, photos', 'Weekly posts'] },
  { title: 'Same NAP everywhere', points: ['Name, address, phone', 'Website, Justdial, Sulekha', 'Remove duplicates'] },
  { title: 'Service pages', points: ['One page per service', 'Mention real areas', 'Call button on top'] },
  { title: 'Reviews', points: ['Ask the same day', 'Reply to every review', 'Never buy reviews'] },
  { title: 'Technical basics', points: ['Fast on mobile', 'LocalBusiness schema', 'Search Console'] },
  { title: 'Track monthly', points: ['Calls and messages', 'Direction requests', 'Note what changed'] },
]

const faqs = [
  {
    question: 'How long does local SEO take to show results in Dehradun?',
    answer:
      'Small fixes like correct hours and categories can help within a few weeks. Steady gains in map rankings usually take three to six months of regular work on reviews, listings and pages, depending on how competitive your category is.',
  },
  {
    question: 'Is Google Business Profile free?',
    answer:
      'Yes. Creating and managing a Google Business Profile is free. You only need to verify that you own or manage the business.',
  },
  {
    question: 'Do I need a website for local SEO?',
    answer:
      'You can appear in the map results with only a Google Business Profile, but a website with clear service pages makes it much easier to rank for more searches and to turn visitors into calls.',
  },
  {
    question: 'What do local SEO services for a small business include?',
    answer:
      'At Rank Mantra they usually include Google Business Profile optimisation, weekly posts, directory and citation clean-up, service page content, review strategy, technical fixes and a monthly report on calls, clicks and rankings.',
  },
]

function blogSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        headline: articleTitle,
        description: metadata.description,
        url: articleUrl,
        image: `https://rankmantra.com${heroImage}`,
        datePublished: '2027-01-04',
        dateModified: '2027-01-04',
        author: { '@type': 'Person', name: 'RankMantra SEO Team' },
        publisher: { '@id': 'https://rankmantra.com/#organization' },
        inLanguage: 'en',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rankmantra.com/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://rankmantra.com/blog/' },
          { '@type': 'ListItem', position: 3, name: articleTitle, item: articleUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  }
}

/* The six-step infographic, built in HTML so it stays readable on phones. */
function ChecklistInfographic() {
  return (
    <figure className="my-8">
      <div className="relative isolate overflow-hidden rounded-3xl bg-[#14305a] p-5 sm:p-9">
        <Image
          src={heroImage}
          alt=""
          fill
          sizes="(min-width: 896px) 832px, 100vw"
          className="-z-20 scale-110 object-cover blur-xl"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#14305a]/75 to-[#0c1f3f]/90" />
        <p className="text-xl font-bold leading-tight text-white sm:text-[28px]">
          Local SEO in Dehradun: the six-step checklist
        </p>
        <span aria-hidden="true" className="mt-3 block h-1 w-16 bg-red-600" />
        <ol className="mt-7 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {checklist.map(({ title, points }, index) => (
            <li key={title} className="rounded-xl bg-white/95 p-4 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)]">
              <div className="flex min-h-[44px] items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-bold text-white ${
                    index % 2 === 0 ? 'bg-red-600' : 'bg-[#14305a]'
                  }`}
                >
                  {index + 1}
                </span>
                <p className="text-base font-bold leading-tight text-zinc-900 sm:text-lg sm:leading-tight">{title}</p>
              </div>
              <ul className="mt-3 space-y-1 text-sm leading-6 text-zinc-600">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-right text-xs text-white/90 sm:text-sm">Rank Mantra | rankmantra.com</p>
      </div>
      <figcaption className="mt-3 text-center text-sm text-zinc-500">
        The six local SEO jobs we work through with every new Dehradun client.
      </figcaption>
    </figure>
  )
}

export default function LocalSeoChecklistDehradunPage() {
  return (
    <>
      <StructuredData id="local-seo-checklist-dehradun-schema" schema={blogSchema()} />
      <div className="bg-[linear-gradient(180deg,#eef2fb_0px,#fbf7f7_520px,#fff_1000px)] text-zinc-800">
        <NavBar />
        <main className="pt-16">
          <article className="blog-article mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
            <BackLink />

            <figure className="mb-10">
              <Image
                src={heroImage}
                alt="Person holding a smartphone showing a local map search result, for local SEO services in Dehradun"
                width={1600}
                height={900}
                priority
                className="aspect-video w-full rounded-3xl object-cover shadow-[0_30px_80px_-40px_rgba(24,24,27,0.45)]"
              />
              <figcaption className="mt-3 text-center text-sm text-zinc-500">
                Hands holding a phone with a map pin, the way most customers now find a local business.
              </figcaption>
            </figure>
            <Eyebrow>Local SEO</Eyebrow>
            <h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight !text-zinc-950 sm:text-5xl lg:text-[52px]"><TwoTone text={articleTitle} highlight="Small Businesses in Dehradun (2027)" /></h1>
            <p className="mt-6 text-sm text-zinc-500">
              By RankMantra SEO Team · 4 January 2027 · 6 min read
            </p>

            <div className="mt-10 space-y-5 text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
              <p>
                Search &quot;dentist near me&quot; or &quot;cake shop in Rajpur Road&quot; on your
                phone and look at what shows up first. It is not the business with the biggest
                website. It is usually the one with a complete Google Business Profile, steady
                reviews and a clear page for the exact service you typed. That is local SEO, and for
                most small businesses in Dehradun it brings more calls than any other kind of online
                marketing.
              </p>
              <p>
                Our team at Rank Mantra works on local SEO for shops, clinics, institutes, hotels and
                service companies across Dehradun and Uttarakhand. This is the same checklist we run
                through with a new client in the first month. You can follow it yourself, one step at
                a time.
              </p>
            </div>

            <div className="mt-10 rounded-3xl bg-red-50/60 p-7 ring-1 ring-red-100 sm:p-8">
              <h2 className="text-xl font-bold !text-zinc-900 sm:text-2xl">Quick <span className="text-red-600">answer</span></h2>
              <p className="mt-4 text-base leading-7 text-zinc-700 sm:text-lg sm:leading-8">
                Local SEO in Dehradun comes down to six jobs: complete and verify your Google
                Business Profile, keep your name, address and phone the same everywhere, build one
                clear page per service and area, collect and answer reviews, fix the technical basics
                on your website, and track calls and direction requests every month.
              </p>
            </div>

            <Section title="Why local search decides who gets the call" highlight="who gets the call">
              <p>
                When someone searches with a place in mind, Google shows a map with three businesses
                before the normal results. Most people call, message or ask for directions from that
                map without scrolling further. If your business is not in those three, the customer
                often never reaches your website at all.
              </p>
              <p>
                Google picks those three using three things: how relevant your profile is to the
                search, how close you are to the person, and how well known and trusted your business
                looks online. You cannot move your shop, but you can improve relevance and trust.
                Every step below works on one of those two.
              </p>
            </Section>

            <Section title="Step 1: Get your Google Business Profile right" highlight="your Google Business Profile right">
              <p>
                Your Google Business Profile is the single most important local SEO asset you own, and
                it is free. Start here before you spend anything.
              </p>
              <ul className={listClass}>
                <li>
                  <strong>Primary category:</strong> pick the one that matches what people search, for
                  example &quot;Digital marketing agency&quot; or &quot;Physiotherapist&quot;, not a
                  vague one.
                </li>
                <li>
                  <strong>Services and products:</strong> list each service with a short description
                  in plain words.
                </li>
                <li>
                  <strong>Hours:</strong> keep them correct, including holidays like Diwali and Holi.
                  Wrong hours bring bad reviews.
                </li>
                <li>
                  <strong>Photos:</strong> add real photos of your shop front, team and work, not stock
                  images. Add a few new ones every month.
                </li>
                <li>
                  <strong>Posts:</strong> share an offer, update or short tip at least once a week. It
                  shows Google and customers that you are active.
                </li>
                <li>
                  <strong>Questions and answers:</strong> add the questions customers ask you on the
                  phone, and answer them yourself.
                </li>
              </ul>
            </Section>

            <Section title="Step 2: Keep your name, address and phone the same everywhere" highlight="the same everywhere">
              <p>
                Google compares your business details across the web. If your profile says &quot;Shop
                4, Shyam Tower&quot; and Justdial says &quot;Near Shimla Bypass&quot; with an old
                mobile number, Google is less sure which details are right. We call this NAP
                consistency: name, address, phone.
              </p>
              <p>
                Write down one exact version of your name, address and phone number. Then check and
                correct it on your website footer, Facebook and Instagram pages, and local directories
                such as Justdial, Sulekha and IndiaMART. Remove duplicate listings where you can. This
                is slow, boring work, and it is also one of the steps that moves rankings most
                reliably.
              </p>
            </Section>

            <Section title="Step 3: Build one clear page for each service and area" highlight="each service and area">
              <p>
                A single &quot;Services&quot; page that lists ten things will rarely rank for any of
                them. Give each main service its own page with its own heading, a few paragraphs on
                what is included, prices or a price range if you are comfortable sharing them, photos
                and a call button.
              </p>
              <p>
                If you serve several parts of the city, mention them naturally, for example Rajpur
                Road, Prem Nagar, Clement Town or Sahastradhara Road. Avoid copying the same page ten
                times with only the area name changed. Google treats those as thin pages, and
                customers find them unhelpful.
              </p>
              <ChecklistInfographic />
            </Section>

            <Section title="Step 4: Ask for reviews and answer every one" highlight="answer every one">
              <p>
                Reviews help rankings and they help a nervous customer decide. The easiest way to get
                them is to ask at the right moment: when a patient thanks you, when a student finishes
                a course, when a job is handed over. Send a short WhatsApp message with your review
                link the same day.
              </p>
              <p>
                Reply to every review, good or bad. Thank happy customers by name and mention the
                service they used. For a poor review, stay calm, apologise for the experience and
                offer to sort it out on a call. Future customers read your replies as closely as the
                reviews. Never buy reviews or write them yourself. Google removes them and can suspend
                the profile.
              </p>
            </Section>

            <Section title="Step 5: Fix the technical basics on your website" highlight="on your website">
              <ul className={listClass}>
                <li>
                  <strong>Mobile first:</strong> most local searches happen on phones, so check that
                  your site loads fast and the call button works with one tap.
                </li>
                <li>
                  <strong>Clear contact details:</strong> show your address, phone and a map on the
                  contact page, in the same format as your Google profile.
                </li>
                <li>
                  <strong>LocalBusiness schema:</strong> add structured data with your name, address,
                  phone, hours and area served so search engines read it correctly.
                </li>
                <li>
                  <strong>Search Console:</strong> connect Google Search Console to see which searches
                  show your site and which pages have errors.
                </li>
              </ul>
            </Section>

            <Section title="Step 6: Track what matters every month" highlight="every month">
              <p>
                Rankings are useful, but they are not the goal. What you want is calls, WhatsApp
                messages, direction requests and walk-ins. Your Google Business Profile shows calls,
                website clicks and direction requests for each month. Compare them month to month, and
                note what you changed, so you know which work paid off.
              </p>
            </Section>

            <Section title="When to bring in local SEO services in Dehradun" highlight="local SEO services in Dehradun">
              <p>
                Many owners can handle steps 1 and 4 on their own. The slower jobs, like cleaning up
                directory listings, writing service pages, fixing schema and reading Search Console
                data, take time that most small businesses do not have. That is where a{' '}
                <Link className={linkClass} href="/blog/seo-company-in-dehradun/">
                  local SEO company in Dehradun
                </Link>{' '}
                helps, because the same team does this every day across many businesses and knows what
                Google is rewarding right now.
              </p>
              <p>
                If you would like a second pair of eyes on your listing, our team offers a{' '}
                <Link className={linkClass} href="/contact-us/">
                  free audit
                </Link>{' '}
                of your Google Business Profile and website. We will tell you what is missing and what
                to fix first, even if you decide to do it yourself.
              </p>
            </Section>

            <BlogFaqs title="Frequently Asked Questions" faqs={faqs} />

            <div className="mt-14 rounded-3xl bg-red-50/60 p-7 ring-1 ring-red-100 sm:p-8">
              <h2 className="text-xl font-bold !text-zinc-900 sm:text-2xl">About <span className="text-red-600">Rank Mantra</span></h2>
              <p className="mt-4 text-base leading-7 text-zinc-700 sm:text-lg sm:leading-8">
                Rank Mantra is a digital marketing agency in Dehradun offering{' '}
                <Link className={linkClass} href="/seo/">
                  SEO
                </Link>
                , Google Business Profile management, Google Ads, social media marketing and website
                development. Visit us at Shyam Tower, Shimla Bypass Road, Dehradun, call{' '}
                <a className={linkClass} href="tel:+918979249912">
                  +91 89792 49912
                </a>{' '}
                or email{' '}
                <a className={linkClass} href="mailto:info@rankmantra.com">
                  info@rankmantra.com
                </a>{' '}
                to ask for a free audit.
              </p>
            </div>
          </article>
          <BlogCta />
        </main>
        <Footer />
      </div>
    </>
  )
}
