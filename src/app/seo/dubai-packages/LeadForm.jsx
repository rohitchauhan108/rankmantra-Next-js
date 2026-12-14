'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowRight, CircleCheck, Lock } from 'lucide-react'

// Same EmailJS account/template as the site's contact page.
const EMAILJS = {
  service: 'service_dp4k7xw',
  template: 'template_t0fhv2q',
  publicKey: 'rWWHLzNsyDThId7TW',
}

export function trackEvent(name, params = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, params)
  }
}

const inputClass =
  'w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-red-600 focus:ring-2 focus:ring-red-600/15'

export default function LeadForm({ whatsappUrl }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS.service,
        EMAILJS.template,
        {
          name: data.name,
          email: data.email,
          subject: `Dubai SEO Package enquiry – ${data.package}`,
          service: 'Search Engine Optimization (SEO)',
          message: [
            `Phone / WhatsApp: ${data.phone}`,
            `Website: ${data.website || 'Not provided'}`,
            `Interested in: ${data.package}`,
            'Source: /seo/dubai-packages/ landing page',
          ].join('\n'),
        },
        EMAILJS.publicKey,
      )
      setStatus('sent')
      trackEvent('generate_lead', {
        form_name: 'dubai_seo_packages',
        package: data.package,
      })
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-center py-8 text-center">
        <CircleCheck size={48} className="fill-red-600 text-white" aria-hidden="true" />
        <p className="mt-4 text-xl font-bold text-zinc-900">Thank you!</p>
        <p className="mt-2 max-w-xs text-sm leading-6 text-zinc-600">
          We&apos;ve received your request. Our SEO team will contact you within
          one business day with your free audit.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'form_success' })}
          className="mt-5 text-sm font-semibold text-red-600 hover:text-red-700"
        >
          Need it faster? Chat on WhatsApp →
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label htmlFor="lead-name" className="sr-only">Full name</label>
        <input id="lead-name" name="name" required autoComplete="name" placeholder="Full name *" className={inputClass} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-phone" className="sr-only">Phone or WhatsApp</label>
          <input id="lead-phone" name="phone" type="tel" required autoComplete="tel" placeholder="Phone / WhatsApp *" className={inputClass} />
        </div>
        <div>
          <label htmlFor="lead-email" className="sr-only">Email</label>
          <input id="lead-email" name="email" type="email" required autoComplete="email" placeholder="Email *" className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="lead-website" className="sr-only">Website URL</label>
        <input id="lead-website" name="website" autoComplete="url" placeholder="Website URL (optional)" className={inputClass} />
      </div>
      <div>
        <label htmlFor="lead-package" className="sr-only">Package</label>
        <select id="lead-package" name="package" defaultValue="AI SEO Starter – AED 599/month" className={inputClass}>
          <option value="AI SEO Starter – AED 599/month">
            AI SEO Starter – AED 599/month
          </option>
          <option>AI SEO Growth – Custom quote</option>
          <option>Not sure yet – advise me</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700 disabled:cursor-wait disabled:opacity-70"
      >
        {status === 'sending' ? 'Sending…' : 'Get My Free SEO Audit'}
        {status !== 'sending' && <ArrowRight size={16} aria-hidden="true" />}
      </button>
      {status === 'error' && (
        <p role="alert" className="text-center text-xs text-red-600">
          Something went wrong. Please try again or message us on WhatsApp.
        </p>
      )}
      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-white">
        <Lock size={12} aria-hidden="true" /> Your details are safe. No spam, ever.
      </p>
    </form>
  )
}

export function TrackedLink({ event, eventParams, children, ...props }) {
  return (
    <a {...props} onClick={() => trackEvent(event, eventParams)}>
      {children}
    </a>
  )
}
