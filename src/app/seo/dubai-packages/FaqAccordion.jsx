'use client'

import { useState } from 'react'

export default function FaqAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="mt-9 divide-y divide-zinc-200">
      {faqs.map(({ question, answer }, index) => {
        const isOpen = openIndex === index
        const questionId = `dubai-seo-faq-question-${index}`
        const answerId = `dubai-seo-faq-answer-${index}`

        return (
          <div key={question} className="py-5">
            <h3>
              <button
                id={questionId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() =>
                  setOpenIndex((currentIndex) =>
                    currentIndex === index ? null : index,
                  )
                }
                className="flex w-full cursor-pointer items-center justify-between gap-5 text-left text-base font-bold text-zinc-900 sm:text-lg"
              >
                {question}
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xl leading-none text-red-600 transition-transform ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              hidden={!isOpen}
              className="max-w-3xl pt-3 pr-10 text-sm leading-7 text-zinc-600 sm:text-base"
            >
              {answer}
            </div>
          </div>
        )
      })}
    </div>
  )
}
