import Link from 'next/link'
import Image from 'next/image'
import NavBar from '@/components/ui/NavBar'
import Footer from '@/components/ui/Footer'
import BlogFaqs from '@/components/blog/BlogFaqs'
import { ArticleSection as Section, BackLink, BlogCta, Eyebrow, PrimaryButton, TwoTone } from '@/components/blog/BlogUi'
import { StructuredData } from '@/components/ui/StructuredData'

export const metadata = {
  title: 'Digital Marketing Agency in Dubai | RankMantra',
  description:
    'Looking for a digital marketing agency in Dubai? See the services that matter, what to ask before hiring and how RankMantra helps UAE businesses grow.',
  alternates: { canonical: 'https://rankmantra.com/blog/digital-marketing-agency-in-dubai/' },
}

const articleUrl = 'https://rankmantra.com/blog/digital-marketing-agency-in-dubai/'
const articleTitle = 'Digital Marketing Agency in Dubai: How to Choose the Right One in 2027'

const linkClass =
  'font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600'

const faqs = [
  {
    question: 'How much does digital marketing cost in Dubai?',
    answer:
      'It depends on your goals, competition and channels. Ask for the agency fee and the advertising spend as two separate figures, so you know where the money goes.',
  },
  {
    question: 'How long does SEO take to show results?',
    answer:
      'Plan for several months rather than weeks. PPC can bring enquiries sooner, which is why many businesses run both.',
  },
  {
    question: 'Can an agency outside Dubai handle my marketing?',
    answer:
      'Yes, for most online work. Check that it understands your market, overlaps with your working hours and can produce good Arabic content if you need it.',
  },
  {
    question: 'What is AEO, and does my business need it?',
    answer: (
      <>
        Answer engine optimisation (AEO) means writing content that search and AI tools can easily use to
        answer a question. Clear question headings, direct answers and accurate business details all help.
        It builds on SEO rather than replacing it:{' '}
        <a
          className={linkClass}
          href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google&apos;s guide to generative AI features in Search
        </a>{' '}
        says SEO best practices still apply.
      </>
    ),
    plainAnswer:
      "Answer engine optimisation (AEO) means writing content that search and AI tools can easily use to answer a question. Clear question headings, direct answers and accurate business details all help. It builds on SEO rather than replacing it: Google's guide to generative AI features in Search says SEO best practices still apply.",
  },
]

const sixMonthPlan = [
  ['Month 1', 'Website audit, keyword and competitor research, tracking setup', 'A written plan and a clear starting point'],
  ['Month 2', 'Technical fixes, key service pages, first ad campaigns', 'Early ad data and first enquiries to assess'],
  ['Months 3 and 4', 'Content, local SEO, ad testing', 'Better targeting and growing search visibility'],
  ['Months 5 and 6', 'Scale what works, cut what does not', 'A firmer view of cost per lead'],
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
        image: 'https://rankmantra.com/blogs/blog5.png',
        datePublished: '2026-12-21',
        dateModified: '2026-12-21',
        author: { '@type': 'Organization', name: 'RankMantra Team' },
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
        mainEntity: faqs.map(({ question, answer, plainAnswer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: plainAnswer ?? answer },
        })),
      },
    ],
  }
}

export default function DigitalMarketingAgencyDubaiPage() {
  return (
    <>
      <StructuredData id="digital-marketing-agency-dubai-schema" schema={blogSchema()} />
      <div className="bg-[linear-gradient(180deg,#eef2fb_0px,#fbf7f7_520px,#fff_1000px)] text-zinc-800">
        <NavBar />
        <main className="pt-16">
          <article className="blog-article mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
            <BackLink />

            <Image
              src="/blogs/blog5.png"
              alt="Digital marketing agency in Dubai by RankMantra"
              width={875}
              height={492}
              priority
              className="mb-10 aspect-[875/492] w-full rounded-3xl object-cover shadow-[0_30px_80px_-40px_rgba(24,24,27,0.45)]"
            />
            <Eyebrow>Digital Marketing</Eyebrow>
            <h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight !text-zinc-950 sm:text-5xl lg:text-[52px]"><TwoTone text={articleTitle} highlight="How to Choose the Right One in 2027" /></h1>
            <p className="mt-6 text-sm text-zinc-500">By the RankMantra Team · 21 December 2026 · 5 min read</p>

            <div className="mt-10 rounded-2xl border border-red-100 bg-red-50/60 p-5 text-base leading-7 text-zinc-700 sm:p-6 sm:text-lg sm:leading-8">
              <strong className="text-zinc-900">Quick answer:</strong> A digital marketing agency in Dubai helps
              your business get found online and win more enquiries through SEO, AEO, PPC, social media and web
              design. Choose one that shows relevant work, reports on leads and keeps your accounts in your name.
            </div>

            <div className="mt-8 space-y-5 text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
              <p>
                Dubai is a crowded place to sell anything. Your customer may speak English, Arabic, Hindi or
                something else, compare five options on a phone and message the first business that answers
                clearly. A good <strong className="text-zinc-900">digital marketing agency in Dubai</strong> helps
                you be that business.
              </p>
            </div>

            <Section title="What does a digital marketing agency in Dubai do?" highlight="agency in Dubai do?">
              <p>
                It brings the right people to your business online and turns more of them into enquiries or
                sales. The work usually covers these areas:
              </p>
              <ul className="list-disc space-y-3 pl-6 marker:text-red-600">
                <li>
                  <Link className={linkClass} href="/seo/">Search engine optimisation (SEO)</Link> helps your
                  website appear when people search Google for what you sell. It takes time, but the traffic is
                  not billed per click.
                </li>
                <li>
                  <Link className={linkClass} href="/pay-per-click/">Pay-per-click (PPC) advertising</Link> puts
                  you in front of buyers quickly through Google Ads and Meta Ads.
                </li>
                <li>
                  <Link className={linkClass} href="/social-media/">Social media marketing</Link> builds
                  familiarity and trust on Instagram, Facebook and LinkedIn.
                </li>
                <li>
                  <Link className={linkClass} href="/website-designing/">Web design</Link> and{' '}
                  <Link className={linkClass} href="/web-develop/">development</Link> give visitors a fast, clear
                  site that makes it easy to call, message or buy.
                </li>
                <li>
                  <Link className={linkClass} href="/online-reputation/">Online reputation management</Link>{' '}
                  looks after your reviews and what people find when they search your name.
                </li>
              </ul>
              <p>
                You may not need all five. A new restaurant and a B2B equipment supplier should not be sold the
                same package.
              </p>
            </Section>

            <Section title="Why does marketing in Dubai need its own plan?" highlight="need its own plan?">
              <p>
                <strong className="text-zinc-900">Language.</strong> English reaches a wide audience, but Arabic
                matters for many buyers. Arabic pages should be written by someone who knows the language, not
                pushed through a translation tool.
              </p>
              <p>
                <strong className="text-zinc-900">Location.</strong> People often search by area, such as
                Business Bay, Deira, JLT or Al Quoz. If you serve particular neighbourhoods, your pages and Google
                Business Profile should say so.
              </p>
              <p>
                <strong className="text-zinc-900">Mobile and messaging.</strong> Many enquiries start on a phone.
                A visible WhatsApp button and a quick reply can matter as much as the advert itself.
              </p>
              <p>
                <strong className="text-zinc-900">Seasons.</strong> Ramadan, Eid, summer and the Dubai Shopping
                Festival change what people buy and when. Campaigns should be planned around them.
              </p>
            </Section>

            <Section title="How does the digital marketing process turn a search into a customer?" highlight="a search into a customer?">
              <p>
                It moves a buyer through five steps. Each one needs its own work, and a weak step can waste the
                effort spent on the others.
              </p>
              <Image
                src="/blogs/blog5-funnel.jpg"
                alt="From search to customer: Discover, Visit, Enquire, Buy and Return"
                width={700}
                height={350}
                className="w-full rounded-2xl shadow-[0_20px_50px_-30px_rgba(24,24,27,0.45)]"
              />
              <ol className="list-decimal space-y-4 pl-6 marker:font-bold marker:text-red-600">
                <li><strong className="text-zinc-900">Discover.</strong> People find you through search results, AI answers, adverts or social posts.</li>
                <li><strong className="text-zinc-900">Visit.</strong> Your page loads quickly, matches what they searched for and explains your offer in plain words.</li>
                <li><strong className="text-zinc-900">Enquire.</strong> A clear button lets them call, message or fill in a short form.</li>
                <li><strong className="text-zinc-900">Buy.</strong> Someone replies promptly, answers questions and follows up.</li>
                <li><strong className="text-zinc-900">Return.</strong> Good service earns reviews, repeat orders and referrals.</li>
              </ol>
              <p>
                Track the numbers between these steps. Many visitors but few enquiries points to the page or the
                offer. Many enquiries but few sales points to lead quality or follow-up.
              </p>
            </Section>

            <Section title="How do you choose the right agency?" highlight="the right agency?">
              <ol className="list-decimal space-y-4 pl-6 marker:font-bold marker:text-red-600">
                <li><strong className="text-zinc-900">Ask to see relevant work.</strong> Look for results from businesses like yours, and ask what the agency actually did to get them.</li>
                <li><strong className="text-zinc-900">Check how success is measured.</strong> Calls, form fills, sales and cost per lead tell you more than likes or impressions.</li>
                <li><strong className="text-zinc-900">Own your accounts.</strong> Your website, Google Ads, Analytics and social pages should stay in your name.</li>
                <li><strong className="text-zinc-900">Read a sample report.</strong> You should understand it without a marketing degree.</li>
                <li><strong className="text-zinc-900">Be wary of guarantees.</strong> No agency controls Google, so nobody can honestly promise the number one spot.</li>
                <li><strong className="text-zinc-900">Know who does the work.</strong> Ask who will manage your account and how often you will speak.</li>
              </ol>
            </Section>

            <Section title="What does a sensible first six months look like?" highlight="first six months look like?">
              <div className="overflow-x-auto rounded-3xl border border-zinc-200 bg-white shadow-[0_14px_40px_-18px_rgba(220,38,38,0.28),0_2px_8px_-2px_rgba(24,24,27,0.06)]">
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="bg-red-600 text-white">
                      <th className="px-5 py-4 font-semibold">Stage</th>
                      <th className="px-5 py-4 font-semibold">Main work</th>
                      <th className="px-5 py-4 font-semibold">What you should see</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sixMonthPlan.map(([stage, work, outcome], index) => (
                      <tr key={stage} className={index < sixMonthPlan.length - 1 ? 'border-b border-zinc-100' : ''}>
                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-zinc-900">{stage}</td>
                        <td className="px-5 py-4 text-zinc-600">{work}</td>
                        <td className="px-5 py-4 text-zinc-600">{outcome}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Timelines vary with your industry, website and budget. Competitive searches such as property or
                clinics can take much longer.
              </p>
            </Section>

            <Section title="How does RankMantra help Dubai businesses?" highlight="help Dubai businesses?">
              <p>
                RankMantra is a digital marketing agency founded in 2015 and based in Dehradun, India. We work
                remotely with clients in India, the UK, the US and the UAE. We are not a Dubai-office agency, and
                we would rather you knew that from the start.
              </p>
              <p>
                One team handles SEO, PPC, social media and web development, so your ads, content and website
                work towards the same goal. Our process runs from audit to strategy, launch and reporting:
              </p>
              <Image
                src="/blogs/blog5-process.jpg"
                alt="RankMantra process: Audit and Research, Custom Strategy, Launch and Optimise, Report and Grow"
                width={701}
                height={210}
                className="w-full rounded-2xl"
              />
              <p>
                You can read about our{' '}
                <Link className={linkClass} href="/uae/seo-services/">SEO services in Dubai and the UAE</Link>,
                compare our <Link className={linkClass} href="/seo/dubai-packages/">Dubai SEO packages</Link> or
                look at our <Link className={linkClass} href="/pay-per-click/">PPC services</Link> and{' '}
                <Link className={linkClass} href="/social-media/">social media marketing</Link>.
              </p>
            </Section>

            <BlogFaqs faqs={faqs} />

            <Section title="Talk to us about your goals" highlight="your goals">
              <p>
                Tell us what you sell, who you want to reach and what has not worked so far. We will suggest where
                to start.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <PrimaryButton>Get a free consultation</PrimaryButton>
                <Link className={linkClass} href="/about-us/">About RankMantra</Link>
                <Link className={linkClass} href="/blog/">Read our blog</Link>
              </div>
              <p className="text-base">
                WhatsApp{' '}
                <a className={linkClass} href="https://wa.me/918979249912" target="_blank" rel="noopener noreferrer">
                  +91 89792 49912
                </a>{' '}
                · <a className={linkClass} href="mailto:info@rankmantra.com">info@rankmantra.com</a>
              </p>
            </Section>
          </article>
          <BlogCta />
        </main>
        <Footer />
      </div>
    </>
  )
}
