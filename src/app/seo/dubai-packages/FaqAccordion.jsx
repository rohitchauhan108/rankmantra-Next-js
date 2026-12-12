'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import styles from './dubai.module.css'

export default function FaqAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="space-y-3.5">
      {faqs.map(({ question, answer }, index) => {
        const isOpen = openIndex === index
        const questionId = `dubai-seo-faq-question-${index}`
        const answerId = `dubai-seo-faq-answer-${index}`

        return (
          <div
            key={question}
            className={`${styles.cardHover} rounded-xl border border-zinc-100 bg-white shadow-[0_6px_24px_-14px_rgba(24,24,27,0.25)]`}
          >
            <h3 className="!text-zinc-900">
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
                className="flex w-full cursor-pointer items-center justify-between gap-5 px-5 py-4 text-left font-sans text-[15px] font-medium text-zinc-900 sm:px-6 sm:py-[18px] sm:text-base"
              >
                {question}
                <Plus
                  size={20}
                  strokeWidth={3}
                  aria-hidden="true"
                  className={`shrink-0 text-red-600 transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                />
              </button>
            </h3>
            <div
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              aria-hidden={!isOpen}
              className={`${styles.faqAnswer} ${isOpen ? styles.faqAnswerOpen : ''}`}
            >
              <div className={styles.faqAnswerInner}>
                <p className="px-5 pb-5 pr-12 text-sm leading-7 text-zinc-600 sm:px-6">
                  {answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
