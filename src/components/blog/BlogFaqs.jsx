import { Plus } from 'lucide-react'
import { TwoTone } from '@/components/blog/BlogUi'

/* FAQ list styled like the Dubai packages accordion, built on <details>
   so it needs no client JavaScript. */
export default function BlogFaqs({ faqs, title = 'Frequently Asked Questions' }) {
  return (
    <section className="mt-14">
      <h2 className="mb-6 text-2xl font-bold leading-tight !text-zinc-900 sm:text-[34px]">
        <TwoTone text={title} highlight={title.split(' ').pop()} />
      </h2>
      <div className="space-y-3.5">
        {faqs.map(({ question, answer }, index) => (
          <details
            key={question}
            name="blog-faqs"
            open={index === 0}
            className="group rounded-xl border border-zinc-100 bg-white shadow-[0_6px_24px_-14px_rgba(24,24,27,0.25)] transition-colors open:border-red-200"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-left text-[15px] font-semibold text-zinc-900 sm:px-6 sm:py-[18px] sm:text-base [&::-webkit-details-marker]:hidden">
              <span>{question}</span>
              <Plus
                size={20}
                strokeWidth={3}
                aria-hidden="true"
                className="shrink-0 text-red-600 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
              />
            </summary>
            <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-in-out group-open:grid-rows-[1fr] motion-reduce:transition-none">
              <div className="min-h-0 overflow-hidden">
                <p className="px-5 pb-5 pr-12 text-sm leading-7 text-zinc-600 sm:px-6 sm:text-base">
                  {answer}
                </p>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
