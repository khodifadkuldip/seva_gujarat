import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import faqData from '../data/faqData.js'

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null)
  const displayFaqs = faqData.slice(0, 5)
  const hasMore = faqData.length > 5

  function toggle(index) {
    setOpenIndex(prev => (prev === index ? null : index))
  }

  return (
    <section className="container-gov py-8 md:py-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gov-blue text-center mb-8">
        વારંવાર પૂછાતા પ્રશ્નો (FAQ)
      </h2>
      <div className="max-w-3xl mx-auto space-y-3">
        {displayFaqs.map((faq, i) => {
          const isOpen = openIndex === i
          return (
            <div
              key={i}
              className="bg-white dark:bg-dark-card border border-gray-border dark:border-dark-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
              >
                <span className="font-medium text-text-primary pr-4 text-sm md:text-base">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-text-muted shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                } grid`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-4 text-sm text-text-secondary dark:text-gray-400 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      {hasMore && (
        <div className="text-center mt-6">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-gov-blue font-medium hover:underline"
          >
            સંપર્ક કરો
            <span>&rarr;</span>
          </Link>
        </div>
      )}
    </section>
  )
}
