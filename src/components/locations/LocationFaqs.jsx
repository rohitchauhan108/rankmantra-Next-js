'use client'

import { useId, useState } from 'react'

// FAQ list for the location pages. A closed <details> hides its body at once,
// so it can't animate; this keeps the same look and slides open and shut.
export default function LocationFaqs({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0)
  const baseId = useId()

  return (
    <div className="space-y-4 lg:col-span-7">
      {faqs.map(([question, answer], index) => {
        const isOpen = openIndex === index
        const buttonId = `${baseId}-q-${index}`
        const panelId = `${baseId}-a-${index}`

        return (
          <div
            key={question}
            className={`rounded-2xl border bg-white p-6 shadow-sm transition-colors duration-300 ${
              isOpen ? 'border-red-200' : 'border-zinc-200'
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-lg font-bold text-zinc-900"
              >
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="mt-4 leading-7 text-zinc-600">{answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
