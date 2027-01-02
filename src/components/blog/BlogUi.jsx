import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'

/* Shared blog building blocks, styled after /seo/dubai-packages/. */

const whatsappUrl =
  'https://wa.me/918979249912?text=Hi%20RankMantra%2C%20I%27d%20like%20a%20free%20SEO%20audit.'

/* Two-colour heading text, as on /social-media/: the closing words in red. */
export function TwoTone({ text, highlight }) {
  if (!highlight || !text.endsWith(highlight)) return text
  return (
    <>
      {text.slice(0, -highlight.length)}
      <span className="text-red-600">{highlight}</span>
    </>
  )
}

export function Eyebrow({ children, align = 'left', className = '' }) {
  return (
    <p
      className={`flex items-center gap-3 text-sm font-semibold text-red-600 ${
        align === 'center' ? 'justify-center' : ''
      } ${className}`}
    >
      <span aria-hidden="true" className="h-px w-6 bg-red-600" />
      {children}
      {align === 'center' && <span aria-hidden="true" className="h-px w-6 bg-red-600" />}
    </p>
  )
}

export function PrimaryButton({ href = '/contact-us/', children, className = '' }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-red-700 ${className}`}
    >
      {children} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  )
}

export function BackLink() {
  return (
    <Link
      href="/blog/"
      className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-red-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:border-red-600 hover:text-red-600"
    >
      <ArrowRight size={16} className="rotate-180" aria-hidden="true" /> Back to Blogs
    </Link>
  )
}

export function ArticleSection({ title, highlight, children }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold leading-tight !text-zinc-900 sm:text-[34px]">
        <TwoTone text={title} highlight={highlight} />
      </h2>
      <div className="mt-5 space-y-5 text-base leading-7 text-zinc-700 sm:text-lg sm:leading-8">
        {children}
      </div>
    </section>
  )
}

/* Dark closing band, as at the foot of the Dubai packages page. */
export function BlogCta() {
  return (
    <section className="relative isolate overflow-hidden bg-[#16181f] px-5 py-14 text-center sm:px-8">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 -z-10 h-full w-full"
      >
        <defs>
          <linearGradient id="blogBandRed" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ef4444" />
            <stop offset="1" stopColor="#991b1b" />
          </linearGradient>
        </defs>
        <path d="M0,0 L14,0 C8,30 4,60 0,82 Z" fill="url(#blogBandRed)" />
        <path d="M0,100 C6,80 14,70 22,100 Z" fill="url(#blogBandRed)" opacity="0.7" />
        <path d="M100,0 L88,0 C92,35 96,70 100,90 Z" fill="url(#blogBandRed)" />
        <path d="M100,100 L80,100 C88,88 95,80 100,70 Z" fill="url(#blogBandRed)" opacity="0.8" />
      </svg>
      <p className="text-sm text-white/90">Let&apos;s Grow Together</p>
      <h2 className="mt-2 text-2xl font-bold leading-tight text-white sm:text-[32px]">
        Want to know where <span className="text-red-500">your website stands?</span>
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">
        Get a free SEO audit from RankMantra and a clear list of what to fix first.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <PrimaryButton>Get Free SEO Audit</PrimaryButton>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
        </a>
      </div>
    </section>
  )
}
