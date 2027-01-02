import Link from 'next/link'
import Image from 'next/image'
import NavBar from '@/components/ui/NavBar'
import Footer from '@/components/ui/Footer'
import { StructuredData } from '@/components/ui/StructuredData'
import BlogFaqs from '@/components/blog/BlogFaqs'
import { BackLink, BlogCta, Eyebrow, PrimaryButton, TwoTone } from '@/components/blog/BlogUi'
import { ArrowRight } from 'lucide-react'

const article = {
  title: 'SEO Audit Checklist: 15 Things to Check on Your Website',
  description: 'Use this 15-point SEO audit checklist to find what is holding your site back, from indexing and speed to local SEO.',
  url: 'https://rankmantra.com/blog/seo-audit-checklist/',
}

function blogSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Blog', '@id': 'https://rankmantra.com/blog/#blog', url: 'https://rankmantra.com/blog/', name: 'RankMantra Blog', description: 'Practical SEO, PPC, social media and web development guides from the RankMantra SEO Team.', inLanguage: 'en', publisher: { '@id': 'https://rankmantra.com/#organization' } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rankmantra.com/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://rankmantra.com/blog/' }] },
    ],
  }
}

function articleSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BlogPosting', '@id': `${article.url}#article`, headline: article.title, description: article.description, url: article.url, datePublished: '2026-11-11', dateModified: '2026-11-11', author: { '@type': 'Person', name: 'RankMantra SEO Team' }, publisher: { '@id': 'https://rankmantra.com/#organization' }, inLanguage: 'en' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rankmantra.com/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://rankmantra.com/blog/' }, { '@type': 'ListItem', position: 3, name: article.title, item: article.url }] },
      { '@type': 'FAQPage', mainEntity: [
        ['How long does it take to see SEO results?', 'Most websites see steady gains within three to six months, although technical fixes can help sooner.'],
        ['Is SEO worth the investment?', 'SEO can be worthwhile when it is tied to measurable enquiries, sales and realistic targets rather than rankings alone.'],
        ['Do I pay per keyword?', 'A good SEO retainer covers a prioritised programme of work, not a fixed number of keywords.'],
      ].map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
    ],
  }
}

export function BlogPage() {
  return (
    <>
      <StructuredData id="blog-structured-data" schema={blogSchema()} />
      <div className="bg-white text-zinc-800">
        <NavBar />
        <main className="pt-16">
          <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_80%_10%,rgba(191,219,254,0.85),transparent_38%),radial-gradient(circle_at_30%_0%,rgba(251,207,232,0.75),transparent_42%),linear-gradient(115deg,#fff1f3_0%,#fdf8fb_50%,#e6effe_100%)] px-5 py-16 sm:px-8 lg:py-24">
            {/* Dot pattern, strongest on the right so it stays clear of the heading */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(220,38,38,0.32)_1.6px,transparent_1.6px)] bg-[length:24px_24px] [mask-image:linear-gradient(100deg,transparent_30%,#000_90%)]"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-40 -right-24 -z-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.24),transparent)]"
            />
            {/* Fade into the white section below */}
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-white to-transparent" />
            <div className="mx-auto max-w-7xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-1.5 text-sm font-semibold text-zinc-900 ring-1 ring-red-100">
                RankMantra Blog
              </p>
              <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.15] tracking-tight !text-zinc-950 sm:text-5xl lg:text-[52px]">
                How Dubai Businesses Can Grow with <span className="text-red-600">the Right SEO Partner in India</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
                Practical guides on SEO, PPC, social media and web development for businesses in India, the UK, the US, the UAE and beyond. No fluff, just what works.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <PrimaryButton>Get Free SEO Audit</PrimaryButton>
              </div>
            </div>
          </section>
          <section className="px-5 py-16 sm:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">
              <Eyebrow align="center">Latest Articles</Eyebrow>
              <h2 className="mt-4 text-center text-3xl font-bold leading-tight !text-zinc-900 sm:text-[38px]">
                Practical guides <span className="text-red-600">from our SEO team</span>
              </h2>
              <div className="mt-12 grid gap-6 md:grid-cols-2">
                <Link
                  href="/blog/local-seo-checklist-dehradun/"
                  className="group flex flex-col rounded-3xl border border-zinc-200 bg-white p-5 shadow-[0_14px_40px_-18px_rgba(220,38,38,0.28),0_2px_8px_-2px_rgba(24,24,27,0.06)] transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_18px_42px_-18px_rgba(220,38,38,0.34),0_4px_12px_-4px_rgba(24,24,27,0.1)] motion-reduce:transition-none sm:p-6"
                >
                  <Image
                    src="/blogs/blog6.webp"
                    alt="Local SEO checklist for small businesses in Dehradun"
                    width={1600}
                    height={900}
                    className="mb-6 aspect-[1600/840] w-full rounded-2xl object-cover"
                  />
                  <Eyebrow>Local SEO</Eyebrow>
                  <h3 className="mt-3 text-xl font-bold leading-snug !text-zinc-900 transition-colors group-hover:!text-red-600">Local SEO Checklist for Small Businesses in Dehradun (2027)</h3>
                  <p className="mt-3 text-xs text-zinc-500">By RankMantra SEO Team · 4 January 2027</p>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">Six steps to get found nearby: Google Business Profile, NAP, service pages, reviews, technical basics and tracking.</p>
                  <p className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-red-600">Read the blog <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></p>
                </Link>
                <Link
                  href="/blog/affordable-seo-services-us/"
                  className="group flex flex-col rounded-3xl border border-zinc-200 bg-white p-5 shadow-[0_14px_40px_-18px_rgba(220,38,38,0.28),0_2px_8px_-2px_rgba(24,24,27,0.06)] transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_18px_42px_-18px_rgba(220,38,38,0.34),0_4px_12px_-4px_rgba(24,24,27,0.1)] motion-reduce:transition-none sm:p-6"
                >
                  <Image
                    src="/blogs/blog6.png"
                    alt="Affordable SEO services for US businesses in 2027"
                    width={1200}
                    height={675}
                    className="mb-6 aspect-[1600/840] w-full rounded-2xl object-cover"
                  />
                  <Eyebrow>SEO Pricing</Eyebrow>
                  <h3 className="mt-3 text-xl font-bold leading-snug !text-zinc-900 transition-colors group-hover:!text-red-600">Affordable SEO Services for US Small Businesses in 2027: What to Pay and What You Should Get</h3>
                  <p className="mt-3 text-xs text-zinc-500">By RankMantra SEO Team · 28 December 2026</p>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">See what SEO really costs in the US, what a fair plan includes and the cheap SEO red flags to avoid.</p>
                  <p className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-red-600">Read the blog <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></p>
                </Link>
                <Link
                  href="/blog/digital-marketing-agency-in-dubai/"
                  className="group flex flex-col rounded-3xl border border-zinc-200 bg-white p-5 shadow-[0_14px_40px_-18px_rgba(220,38,38,0.28),0_2px_8px_-2px_rgba(24,24,27,0.06)] transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_18px_42px_-18px_rgba(220,38,38,0.34),0_4px_12px_-4px_rgba(24,24,27,0.1)] motion-reduce:transition-none sm:p-6"
                >
                  <Image
                    src="/blogs/blog5.png"
                    alt="Digital marketing agency in Dubai by RankMantra"
                    width={875}
                    height={492}
                    className="mb-6 aspect-[1600/840] w-full rounded-2xl object-cover"
                  />
                  <Eyebrow>Digital Marketing</Eyebrow>
                  <h3 className="mt-3 text-xl font-bold leading-snug !text-zinc-900 transition-colors group-hover:!text-red-600">Digital Marketing Agency in Dubai: How to Choose the Right One in 2027</h3>
                  <p className="mt-3 text-xs text-zinc-500">By the RankMantra Team · 21 December 2026</p>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">See the services that matter, what to ask before hiring and how RankMantra helps UAE businesses grow.</p>
                  <p className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-red-600">Read the blog <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></p>
                </Link>
                <Link
                  href="/blog/seo-company-in-dehradun/"
                  className="group flex flex-col rounded-3xl border border-zinc-200 bg-white p-5 shadow-[0_14px_40px_-18px_rgba(220,38,38,0.28),0_2px_8px_-2px_rgba(24,24,27,0.06)] transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_18px_42px_-18px_rgba(220,38,38,0.34),0_4px_12px_-4px_rgba(24,24,27,0.1)] motion-reduce:transition-none sm:p-6"
                >
                  <Image
                    src="/blogs/blog4.webp"
                    alt="SEO company in Dehradun"
                    width={1600}
                    height={840}
                    className="mb-6 aspect-[1600/840] w-full rounded-2xl object-cover"
                  />
                  <Eyebrow>Local SEO</Eyebrow>
                  <h3 className="mt-3 text-xl font-bold leading-snug !text-zinc-900 transition-colors group-hover:!text-red-600">SEO Company in Dehradun: How to Pick One That Brings Real Enquiries</h3>
                  <p className="mt-3 text-xs text-zinc-500">By RankMantra SEO Team · 15 December 2026</p>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">Learn what a Dehradun SEO agency should cover, what to ask before hiring and how to measure real business results.</p>
                  <p className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-red-600">Read the blog <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></p>
                </Link>
                <Link
                  href="/blog/seo-partner-india-dubai-businesses/"
                  className="group flex flex-col rounded-3xl border border-zinc-200 bg-white p-5 shadow-[0_14px_40px_-18px_rgba(220,38,38,0.28),0_2px_8px_-2px_rgba(24,24,27,0.06)] transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_18px_42px_-18px_rgba(220,38,38,0.34),0_4px_12px_-4px_rgba(24,24,27,0.1)] motion-reduce:transition-none sm:p-6"
                >
                  <Image
                    src="/blogs/blog3.webp"
                    alt="SEO partner in India for Dubai businesses"
                    width={1600}
                    height={840}
                    className="mb-6 aspect-[1600/840] w-full rounded-2xl object-cover"
                  />
                  <Eyebrow>International SEO</Eyebrow>
                  <h3 className="mt-3 text-xl font-bold leading-snug !text-zinc-900 transition-colors group-hover:!text-red-600">How Dubai Businesses Can Grow with the Right SEO Partner in India</h3>
                  <p className="mt-3 text-xs text-zinc-500">By RankMantra SEO Team · 25 November 2026</p>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">Learn how UAE businesses can choose an Indian SEO partner, compare costs and build search visibility across Dubai.</p>
                  <p className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-red-600">Read the blog <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></p>
                </Link>
                <Link
                  href="/blog/seo-agency-india-for-uk-clients/"
                  className="group flex flex-col rounded-3xl border border-zinc-200 bg-white p-5 shadow-[0_14px_40px_-18px_rgba(220,38,38,0.28),0_2px_8px_-2px_rgba(24,24,27,0.06)] transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_18px_42px_-18px_rgba(220,38,38,0.34),0_4px_12px_-4px_rgba(24,24,27,0.1)] motion-reduce:transition-none sm:p-6"
                >
                  <Image
                    src="/blogs/blog2.webp"
                    alt="SEO agency India for UK clients"
                    width={1600}
                    height={840}
                    className="mb-6 aspect-[1600/840] w-full rounded-2xl object-cover"
                  />
                  <Eyebrow>International SEO</Eyebrow>
                  <h3 className="mt-3 text-xl font-bold leading-snug !text-zinc-900 transition-colors group-hover:!text-red-600">SEO Agency India for UK Clients: How to Choose the Right Partner</h3>
                  <p className="mt-3 text-xs text-zinc-500">By RankMantra SEO Team · 16 November 2026</p>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">Learn what UK businesses should expect from an Indian SEO partner, how to vet providers and which questions to ask before signing.</p>
                  <p className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-red-600">Read the blog <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></p>
                </Link>
                <Link
                  href="/blog/seo-audit-checklist"
                  className="group flex flex-col rounded-3xl border border-zinc-200 bg-white p-5 shadow-[0_14px_40px_-18px_rgba(220,38,38,0.28),0_2px_8px_-2px_rgba(24,24,27,0.06)] transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_18px_42px_-18px_rgba(220,38,38,0.34),0_4px_12px_-4px_rgba(24,24,27,0.1)] motion-reduce:transition-none sm:p-6"
                >
                  <Image
                    src="/blogs/blog1.jpeg"
                    alt="SEO audit checklist"
                    width={1600}
                    height={840}
                    className="mb-6 aspect-[1600/840] w-full rounded-2xl object-cover"
                  />
                  <Eyebrow>Technical SEO</Eyebrow>
                  <h3 className="mt-3 text-xl font-bold leading-snug !text-zinc-900 transition-colors group-hover:!text-red-600">{article.title}</h3>
                  <p className="mt-3 text-xs text-zinc-500">By RankMantra SEO Team · 11 November 2026 · 8 min read</p>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">{article.description}</p>
                  <p className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-red-600">Read the blog <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></p>
                </Link>
              </div>
            </div>
          </section>
          <BlogCta />
        </main>
        <Footer />
      </div>
    </>
  )
}

export function BlogArticlePage() {
  return (
    <>
      <StructuredData id="blog-article-structured-data" schema={articleSchema()} />
      <div className="bg-[linear-gradient(180deg,#eef2fb_0px,#fbf7f7_520px,#fff_1000px)] text-zinc-800"><NavBar /><main className="pt-16"><article className="blog-article mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16"><BackLink /><Eyebrow>SEO pricing guide</Eyebrow><h1 className="mt-5 text-4xl font-bold leading-[1.15] tracking-tight !text-zinc-950 sm:text-5xl lg:text-[52px]"><TwoTone text={article.title} highlight="15 Things to Check on Your Website" /></h1><p className="mt-6 text-sm text-zinc-500">By RankMantra SEO Team · Published 8 November 2026 · 8 min read</p><p className="mt-10 text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">SEO is usually paid for as a monthly retainer, and the right amount depends on your market, your competition and how much work your site needs. Published 2026 figures put typical US small-business retainers at roughly $1,500 to $3,000 a month, while bilingual agency retainers in the UAE range from about AED 4,000 to AED 25,000 a month. Reliable UK figures are harder to find, so compare several written quotes.</p>
        <ArticleSection title="What SEO costs by market" highlight="by market"><div className="overflow-x-auto rounded-3xl border border-zinc-200 bg-white shadow-[0_14px_40px_-18px_rgba(220,38,38,0.28),0_2px_8px_-2px_rgba(24,24,27,0.06)]"><table className="w-full border-collapse text-left text-sm sm:text-base"><thead><tr className="bg-red-600 text-white"><th className="px-5 py-4 font-semibold text-white">Market</th><th className="px-5 py-4 font-semibold text-white">Directional published range</th></tr></thead><tbody><tr className="border-b border-zinc-100"><td className="px-5 py-4 font-semibold text-zinc-900">United States</td><td className="px-5 py-4 text-zinc-600">$1,500–$3,000 per month for many small-business retainers.</td></tr><tr className="border-b border-zinc-100"><td className="px-5 py-4 font-semibold text-zinc-900">United Arab Emirates</td><td className="px-5 py-4 text-zinc-600">AED 4,000–AED 25,000 per month depending on scope and language.</td></tr><tr><td className="px-5 py-4 font-semibold text-zinc-900">United Kingdom</td><td className="px-5 py-4 text-zinc-600">No reliable benchmark; compare itemised quotes and scope.</td></tr></tbody></table></div><p>These figures are directional. Competition, site size and the required scope change the right investment for every business.</p></ArticleSection>
        <ArticleSection title="The three common pricing models" highlight="pricing models"><p><strong>Monthly retainer.</strong> The most common model, covering ongoing technical, content, link and reporting work.</p><p><strong>Project-based.</strong> A fixed fee for a defined audit, migration or content project.</p><p><strong>Hourly or consulting.</strong> Useful when an in-house team needs expert guidance or a second opinion.</p></ArticleSection>
        <ArticleSection title="What drives the price" highlight="the price"><p>Competition matters: crowded sectors such as real estate, finance, legal and healthcare need more content and authority. Site size and condition matter too; a product catalogue with technical problems needs more work than a small brochure site. Finally, scope matters: technical fixes, content, local SEO, link building and reporting should all be clear in the quote.</p></ArticleSection>
        <ArticleSection title="What a monthly SEO retainer should include" highlight="should include"><ol><li>Technical audit and prioritised fixes.</li><li>Keyword research and a page-level content plan.</li><li>On-page optimisation and useful content.</li><li>Local or e-commerce SEO where relevant.</li><li>Ethical link building or digital PR.</li><li>A monthly report covering rankings, traffic, leads and completed work.</li></ol></ArticleSection>
        <ArticleSection title="Red flags in an SEO quote" highlight="SEO quote"><ul><li>Guaranteed rankings or a secret formula.</li><li>No access to your own analytics and Search Console accounts.</li><li>A fixed keyword count with no explanation of business value.</li><li>Unclear deliverables, lock-in terms or reporting.</li></ul></ArticleSection>
        <ArticleSection title="How RankMantra prices SEO" highlight="prices SEO"><p>RankMantra starts with a free audit and recommends a scope based on your market, site and goals. UK, US and UAE businesses can review the relevant <Link className="font-semibold text-red-600 underline decoration-red-200 underline-offset-4 transition hover:decoration-red-600" href="/uk/seo-services">location SEO service</Link> before requesting a quote. Packages include technical review, keyword mapping, on-page optimisation and monthly reporting.</p></ArticleSection>
        <BlogFaqs title="Frequently asked questions" faqs={[
          { question: 'How long does it take to see SEO results?', answer: 'Most sites see steady gains within three to six months. Technical fixes can help sooner.' },
          { question: 'Is SEO worth the investment?', answer: 'It can be, when work is tied to measurable enquiries, sales and realistic targets rather than rankings alone.' },
          { question: 'Do I pay per keyword?', answer: 'A good retainer covers a prioritised programme of work, not a fixed number of keywords.' },
        ]} />
        <div className="mt-12 rounded-3xl bg-red-50/60 p-7 ring-1 ring-red-100 sm:p-8"><h2 className="text-2xl font-bold leading-tight !text-zinc-900">Not sure <span className="text-red-600">what your site needs?</span></h2><p className="mt-3 text-base leading-7 text-zinc-600">Request a free SEO audit and get a clear view of the highest-priority opportunities.</p><PrimaryButton className="mt-6">Get your free SEO audit</PrimaryButton></div>
      </article><BlogCta /></main><Footer /></div>
    </>
  )
}

function ArticleSection({ title, highlight, children }) {
  return <section className="mt-14"><h2 className="text-2xl font-bold leading-tight !text-zinc-900 sm:text-[34px]"><TwoTone text={title} highlight={highlight} /></h2><div className="mt-5 space-y-4 text-base leading-7 text-zinc-700 marker:font-bold marker:text-red-600 sm:text-lg sm:leading-8 [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_strong]:text-zinc-900 [&_ul]:list-disc [&_ul]:pl-6">{children}</div></section>
}
