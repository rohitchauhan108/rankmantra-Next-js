import Link from 'next/link'
import Image from 'next/image'
import NavBar from '@/components/ui/NavBar'
import Footer from '@/components/ui/Footer'
import BlogFaqs from '@/components/blog/BlogFaqs'
import { ArticleSection as Section, BackLink, BlogCta, Eyebrow, TwoTone } from '@/components/blog/BlogUi'
import { StructuredData } from '@/components/ui/StructuredData'

export const metadata = {
  title: 'SEO Company in Dehradun: How to Choose | RankMantra',
  description:
    'Looking for an SEO company in Dehradun? See what local SEO should include, what to ask, red flags to avoid and how to judge real results.',
  alternates: { canonical: 'https://rankmantra.com/blog/seo-company-in-dehradun/' },
}

const articleUrl = 'https://rankmantra.com/blog/seo-company-in-dehradun/'
const articleTitle = 'SEO Company in Dehradun: How to Pick One That Brings Real Enquiries'

const faqs = [
  {
    question: 'How much does an SEO company in Dehradun charge?',
    answer:
      'It depends on competition, website condition and the amount of work. Ask for a written scope and compare what is included, not only the price.',
  },
  {
    question: 'How long does local SEO take?',
    answer:
      'Profile corrections can help sooner, but steady results usually take three to six months.',
  },
  {
    question: 'Can I rank in areas where I have no office?',
    answer:
      'Service pages can attract searches, but map visibility depends heavily on distance. Do not create fake addresses.',
  },
  {
    question: 'Do I need a website if I have a Google Business Profile?',
    answer:
      'A website gives you more room to explain services, answer questions and collect enquiries. The two work well together.',
  },
  {
    question: 'Is SEO useful for a small business?',
    answer:
      'Usually yes, if people search for what you sell. Start with your profile and most important service pages.',
  },
  {
    question: 'Can I do local SEO myself?',
    answer:
      'You can handle many basics, such as your profile, photos and review replies. Get help when technical problems, competition or lack of time hold you back.',
  },
  {
    question: 'How often should I post new content?',
    answer:
      'There is no fixed number. Publish when you have something useful to say, and keep existing pages accurate.',
  },
  {
    question: 'Why did my ranking change?',
    answer:
      "Results vary with the searcher's location and the words used. Competitor activity, Google updates and changes to your own site can also play a part.",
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
        datePublished: '2026-12-15',
        dateModified: '2026-12-15',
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

export default function SeoCompanyDehradunPage() {
  return (
    <>
      <StructuredData id="seo-company-dehradun-schema" schema={blogSchema()} />
      <div className="bg-[linear-gradient(180deg,#eef2fb_0px,#fbf7f7_520px,#fff_1000px)] text-zinc-800">
        <NavBar />
        <main className="pt-16">
          <article className="blog-article mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
            <BackLink />

            <Image
              src="/blogs/blog4.webp"
              alt="SEO company in Dehradun helping local businesses get found by nearby customers"
              width={1600}
              height={840}
              priority
              className="mb-10 aspect-[1600/840] w-full rounded-3xl object-cover shadow-[0_30px_80px_-40px_rgba(24,24,27,0.45)]"
            />
            <Eyebrow>Local SEO</Eyebrow>
            <h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight !text-zinc-950 sm:text-5xl lg:text-[52px]"><TwoTone text={articleTitle} highlight="How to Pick One That Brings Real Enquiries" /></h1>
            <p className="mt-6 text-sm text-zinc-500">
              By RankMantra SEO Team · 15 December 2026 · 9 min read
            </p>

            <div className="mt-10 space-y-5 text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
              <p>
                Finding the right{' '}
                <Link className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="/">
                  SEO company in Dehradun
                </Link>{' '}
                starts with a clear business goal. You may want more qualified enquiries, bookings,
                calls or visits from people searching for your services. A good agency should show
                how its work connects to that goal and how it will measure progress.
              </p>
              <p>
                Dehradun businesses serve different audiences, from local residents and students to
                visitors exploring Uttarakhand. A useful local SEO plan reflects the customers a
                business wants to reach, the areas it serves and the questions people ask before
                choosing a provider. This guide explains what to look for when comparing agencies.
              </p>
            </div>

            <div className="mt-10 rounded-3xl bg-red-50/60 p-7 ring-1 ring-red-100 sm:p-8">
              <h2 className="text-xl font-bold !text-zinc-900 sm:text-2xl">Key <span className="text-red-600">takeaways</span></h2>
              <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-7 text-zinc-700 marker:text-red-600 sm:text-lg sm:leading-8">
                <li>For many local businesses, Google Business Profile is the first thing customers see.</li>
                <li>Judge results by calls and enquiries, not only rankings.</li>
                <li>Nobody can guarantee the top position on Google.</li>
                <li>Your website and accounts should stay in your name.</li>
              </ul>
            </div>

            <Section title="What should an SEO company in Dehradun do?" highlight="in Dehradun do?">
              <p>The work depends on your business, but a sensible plan usually covers these areas.</p>
              <figure className="my-6">
                <Image
                  src="/blogs/blog4.1.webp"
                  alt="Local SEO checklist showing Business Profile, website fixes, local pages, consistent details, real reviews and reporting"
                  width={1600}
                  height={840}
                  className="aspect-[1600/840] w-full rounded-3xl object-cover"
                />
                <figcaption className="mt-3 text-center text-sm text-zinc-500">
                  Local SEO checklist showing Business Profile, website fixes, local pages,
                  consistent details, real reviews and reporting
                </figcaption>
              </figure>
              <ul className="list-disc space-y-3 pl-6 marker:text-red-600">
                <li>
                  <strong>Google Business Profile:</strong> correct category, hours, services,
                  photos and replies to reviews.
                </li>
                <li>
                  <strong>Website fixes:</strong> a fast, mobile-friendly site that Google can crawl.
                </li>
                <li>
                  <strong>Local keywords and pages:</strong> useful pages for the services and areas
                  you really cover.
                </li>
                <li>
                  <strong>Consistent details:</strong> the same business name, address and phone
                  number everywhere.
                </li>
                <li>
                  <strong>Reviews:</strong> asking real customers for honest feedback, never buying
                  it.
                </li>
                <li>
                  <strong>Reporting:</strong> showing calls, direction requests, forms and organic
                  visits.
                </li>
              </ul>
              <p>
                Google says local results mainly depend on relevance, distance and prominence. You
                cannot move a customer closer to your shop, but you can make your information
                clearer and build a stronger reputation.
              </p>
            </Section>

            <Section title="How to set up your Google Business Profile properly" highlight="Business Profile properly">
              <p>This is usually the quickest place to find gaps. Go through it slowly, one item at a time.</p>
              <ul className="list-disc space-y-3 pl-6 marker:text-red-600">
                <li>
                  <strong>Name:</strong> use your real business name. Adding extra keywords to it
                  breaks Google&apos;s guidelines and can get the profile suspended.
                </li>
                <li>
                  <strong>Primary category:</strong> pick the one that describes your main business
                  most closely. Add others only where they are true.
                </li>
                <li>
                  <strong>Address or service area:</strong> show your address if customers visit you.
                  If you only travel to them, set a service area and hide the address.
                </li>
                <li>
                  <strong>Hours:</strong> keep them current, including holidays and seasonal changes.
                </li>
                <li>
                  <strong>Services and products:</strong> describe them in the words a customer would
                  use.
                </li>
                <li>
                  <strong>Photos:</strong> add clear, recent pictures of your entrance, interior,
                  team and work. Stock photos tell people very little.
                </li>
                <li>
                  <strong>Reviews:</strong> reply to them politely, including the unhappy ones.
                  Future customers read your replies.
                </li>
              </ul>
              <p>
                Do not treat the profile as a one-time task. Check it every month, because hours
                change, services change and the public can suggest edits.
              </p>
            </Section>

            <Section title="How to choose local keywords" highlight="local keywords">
              <p>
                Start with your customers, not a keyword tool. Write down the questions people ask on
                the phone, at the counter and on WhatsApp. Those are often the words they type into
                Google.
              </p>
              <p>
                Then group the searches by what the person wants. Someone searching for a price or an
                appointment is closer to buying than someone looking for general information. Both
                matter, but they need different pages.
              </p>
              <p>
                Location words should be natural. Areas such as Rajpur Road, Ballupur, Prem Nagar,
                Clement Town or the Shimla Bypass belong on your site only if you really serve them.
                Twenty near-identical pages with only the area name changed help nobody.
              </p>
              <p>
                Some people search in English, some in Hindi and many in a mix of both. Listen to how
                your own customers speak before deciding what to write.
              </p>
            </Section>

            <Section title="What your website needs" highlight="website needs">
              <p>
                Even a strong profile can lose an enquiry if the website disappoints. Check these
                basics on your own phone.
              </p>
              <ul className="list-disc space-y-3 pl-6 marker:text-red-600">
                <li>Can a visitor tell what you do and where you are within a few seconds?</li>
                <li>Is the phone number easy to tap?</li>
                <li>Does every main service have its own useful page?</li>
                <li>Do pages load without a long wait on mobile data?</li>
                <li>Is the enquiry form short, and does it actually reach your inbox?</li>
                <li>Do you show real people, real work and clear contact details?</li>
              </ul>
              <p>
                Each service page should answer what is offered, who it is for, how the process works,
                what affects the price and what to do next.
              </p>
            </Section>

            <Section title="Reviews, listings and local links" highlight="local links">
              <p>
                Reviews build trust. Ask soon after the work is done, while the experience is fresh,
                and ask everyone rather than only the customers you expect to be pleased. Do not
                offer gifts or discounts for reviews.
              </p>
              <p>
                Directory listings should carry the same name, address and phone number as your
                website. If you have moved or changed a number, update the old entries.
              </p>
              <p>
                Good local links usually come from real relationships: trade associations, suppliers,
                local news, college events or a community programme you support. A few relevant
                mentions are worth more than a bundle of random links.
              </p>
            </Section>

            <Section title="Local examples worth thinking about" highlight="worth thinking about">
              <p>These are illustrations of how search needs differ, not client case studies.</p>
              <div className="overflow-x-auto rounded-3xl border border-zinc-200 bg-white shadow-[0_14px_40px_-18px_rgba(220,38,38,0.28),0_2px_8px_-2px_rgba(24,24,27,0.06)]">
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="bg-red-600 text-white">
                      <th className="px-5 py-4 font-semibold">Business</th>
                      <th className="px-5 py-4 font-semibold">What customers may search</th>
                      <th className="px-5 py-4 font-semibold">What to focus on</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-zinc-100">
                      <td className="px-5 py-4 font-semibold text-zinc-900">Hotel or homestay</td>
                      <td className="px-5 py-4 text-zinc-600">stay near a landmark, parking, family rooms</td>
                      <td className="px-5 py-4 text-zinc-600">Photos, reviews and seasonal pages</td>
                    </tr>
                    <tr className="border-b border-zinc-100">
                      <td className="px-5 py-4 font-semibold text-zinc-900">School or institute</td>
                      <td className="px-5 py-4 text-zinc-600">courses, fees, admissions near me</td>
                      <td className="px-5 py-4 text-zinc-600">Clear course pages and enquiry forms</td>
                    </tr>
                    <tr className="border-b border-zinc-100">
                      <td className="px-5 py-4 font-semibold text-zinc-900">Clinic</td>
                      <td className="px-5 py-4 text-zinc-600">treatment plus area name, timings</td>
                      <td className="px-5 py-4 text-zinc-600">Accurate profile and trustworthy information</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 font-semibold text-zinc-900">Retail or service shop</td>
                      <td className="px-5 py-4 text-zinc-600">product or repair near me</td>
                      <td className="px-5 py-4 text-zinc-600">Map visibility, hours and phone calls</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Section>

            <Section title="How to measure whether SEO is working" highlight="SEO is working">
              <div className="overflow-x-auto rounded-3xl border border-zinc-200 bg-white shadow-[0_14px_40px_-18px_rgba(220,38,38,0.28),0_2px_8px_-2px_rgba(24,24,27,0.06)]">
                <table className="w-full border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="bg-red-600 text-white">
                      <th className="px-5 py-4 font-semibold">Measure</th>
                      <th className="px-5 py-4 font-semibold">Where to check</th>
                      <th className="px-5 py-4 font-semibold">What it tells you</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-zinc-100">
                      <td className="px-5 py-4 font-semibold text-zinc-900">Calls and direction requests</td>
                      <td className="px-5 py-4 text-zinc-600">Business Profile performance</td>
                      <td className="px-5 py-4 text-zinc-600">Whether local searchers take action</td>
                    </tr>
                    <tr className="border-b border-zinc-100">
                      <td className="px-5 py-4 font-semibold text-zinc-900">Search clicks and queries</td>
                      <td className="px-5 py-4 text-zinc-600">Google Search Console</td>
                      <td className="px-5 py-4 text-zinc-600">Which searches bring people to your site</td>
                    </tr>
                    <tr className="border-b border-zinc-100">
                      <td className="px-5 py-4 font-semibold text-zinc-900">Forms and messages</td>
                      <td className="px-5 py-4 text-zinc-600">Analytics and your inbox</td>
                      <td className="px-5 py-4 text-zinc-600">How many enquiries the website produces</td>
                    </tr>
                    <tr className="border-b border-zinc-100">
                      <td className="px-5 py-4 font-semibold text-zinc-900">Lead quality</td>
                      <td className="px-5 py-4 text-zinc-600">Your sales notes</td>
                      <td className="px-5 py-4 text-zinc-600">Whether enquiries are worth following up</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 font-semibold text-zinc-900">New customers</td>
                      <td className="px-5 py-4 text-zinc-600">Billing or CRM records</td>
                      <td className="px-5 py-4 text-zinc-600">Whether the work pays for itself</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Write down your starting numbers before any work begins. Without a baseline, nobody
                can honestly say what has improved. Compare similar periods too, since tourism,
                admissions and wedding seasons can change demand a lot.
              </p>
            </Section>

            <Section title="Local agency or remote agency?" highlight="remote agency?">
              <p>
                Either can do good work. A local team can meet you, visit your premises and
                understand the areas your customers come from. Still, an office nearby is not proof
                of quality. Ask to see the plan and the reporting.
              </p>
              <h3 className="mt-6 text-xl font-bold !text-zinc-900 sm:text-2xl">Questions to ask before hiring</h3>
              <ul className="mt-3 list-disc space-y-3 pl-6 marker:text-red-600">
                <li>What will you do in the first 90 days?</li>
                <li>Which searches matter for my business, and why?</li>
                <li>What will the monthly report show?</li>
                <li>How do you get links and reviews?</li>
                <li>Who owns the website, content and accounts?</li>
                <li>Is there a lock-in period?</li>
              </ul>
              <p>
                Walk away from guaranteed rankings, bulk backlinks, fake reviews and reports you
                cannot understand.
              </p>
            </Section>

            <Section title="Common mistakes that hold local businesses back" highlight="hold local businesses back">
              <ul className="list-disc space-y-3 pl-6 marker:text-red-600">
                <li>
                  <strong>Chasing one keyword.</strong> Customers search in many ways, so a single
                  ranking says little about total enquiries.
                </li>
                <li>
                  <strong>Stopping after the first fixes.</strong> Competitors keep collecting reviews
                  and adding pages.
                </li>
                <li>
                  <strong>Ignoring missed calls.</strong> Better visibility cannot help if nobody
                  answers.
                </li>
                <li>
                  <strong>Copying competitor content.</strong> It gives readers no reason to choose
                  you.
                </li>
                <li>
                  <strong>Changing the website without a plan.</strong> Removing or renaming pages
                  without redirects can lose traffic.
                </li>
              </ul>
            </Section>

            <Section title="What a realistic first 90 days looks like" highlight="first 90 days looks like">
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
                    <tr className="border-b border-zinc-100">
                      <td className="px-5 py-4 font-semibold text-zinc-900">Days 1 to 30</td>
                      <td className="px-5 py-4 text-zinc-600">Audit, tracking, profile corrections and urgent fixes</td>
                      <td className="px-5 py-4 text-zinc-600">A baseline and a priority list</td>
                    </tr>
                    <tr className="border-b border-zinc-100">
                      <td className="px-5 py-4 font-semibold text-zinc-900">Days 31 to 60</td>
                      <td className="px-5 py-4 text-zinc-600">Service pages, listings and a review request routine</td>
                      <td className="px-5 py-4 text-zinc-600">Updated pages and consistent details</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 font-semibold text-zinc-900">Days 61 to 90</td>
                      <td className="px-5 py-4 text-zinc-600">Local content, outreach and enquiry review</td>
                      <td className="px-5 py-4 text-zinc-600">A progress report and next plan</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                This is a typical outline, not a promise. A website with serious technical problems
                may need more time at the start.
              </p>
            </Section>

            <Section title="How RankMantra works" highlight="RankMantra works">
              <p>
                RankMantra is a digital marketing agency on Shimla Bypass Road, Dehradun, working
                since 2015. We begin with a free audit, map searches to pages, fix technical
                problems, publish useful content and review progress every month.
              </p>

              <figure className="my-6">
                <Image
                  src="/blogs/blog4.2.webp"
                  alt="RankMantra's five-step local SEO process: free audit, keyword map, quick fixes, content and monthly review"
                  width={1600}
                  height={840}
                  className="aspect-[1600/840] w-full rounded-3xl object-cover"
                />
                <figcaption className="mt-3 text-center text-sm text-zinc-500">
                  RankMantra&apos;s five-step local SEO process: free audit, keyword map, quick
                  fixes, content and monthly review
                </figcaption>
              </figure>

              <p>
                Most campaigns need three to six months to build steady results. See our{' '}
                <Link className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="/seo/">
                  SEO services
                </Link>
                ,{' '}
                <Link className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="/seo-package/">
                  SEO packages
                </Link>
                ,{' '}
                <Link className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="/our-clients/">
                  clients
                </Link>{' '}
                and{' '}
                <Link className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="/about-us/">
                  about us
                </Link>
                . If your site needs work first, we also offer{' '}
                <Link className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="/web-develop/">
                  web development
                </Link>{' '}
                and{' '}
                <Link className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="/website-redesign/">
                  website redesign
                </Link>
                . For quicker enquiries, ask about{' '}
                <Link className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="/pay-per-click/">
                  PPC
                </Link>
                .
              </p>
            </Section>

            <BlogFaqs title="Frequently asked questions" faqs={faqs} />

            <Section title="Conclusion">
              <p>
                Choose the company that explains things clearly, measures what matters to your
                business and is honest about what it cannot promise.
              </p>
              <p>
                Want to know where your business stands?{' '}
                <Link className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="/contact-us/">
                  Get a free SEO audit
                </Link>{' '}
                from RankMantra, call{' '}
                <a className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="tel:+918979249912">
                  +91 8979249912
                </a>
                , or email{' '}
                <a className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="mailto:info@rankmantra.com">
                  info@rankmantra.com
                </a>
                .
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