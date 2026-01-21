"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

const faqData: FAQItem[] = [
  {
    question: "What makes you different from HomeAdvisor or Angi?",
    answer:
      "Those companies sell the same lead to multiple contractors. We deliver exclusive leads straight to your inbox that are yours alone. No bidding wars, no wasted time.",
  },
  {
    question: "What if my market is already taken?",
    answer:
      "We only work with one client per niche per market. If your spot is open, you can lock it in before your competitor does. Once it's taken, it's gone.",
  },
  {
    question: "How soon will I see results?",
    answer:
      "Most clients start seeing qualified leads in the first 2–3 weeks after launch. Some close deals within the first 30 days.",
  },
  {
    question: "What if this doesn't work in my industry?",
    answer:
      "We've generated $53M+ in closed deals across 30+ industries. During your Growth Audit, we'll show you data from your niche before you commit.",
  },
  {
    question: "Are the leads really qualified?",
    answer:
      "Absolutely. Every lead has replied to our outreach showing interest and are either seeking a quote, a call, or an in-person meeting. These aren't cold lists, they're warm opportunities ready to convert.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-slate-700 border-t-4 border-purple-500 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-300">
              Get answers to the most common questions about our lead generation service
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-lg border-2 border-slate-600 hover:border-gradient-to-r hover:from-purple-500 hover:to-blue-500 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-inset transition-colors duration-200"
                >
                  <h3 className="text-lg font-semibold text-white pr-4">{faq.question}</h3>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <ChevronUp className="w-5 h-5 text-purple-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-purple-400" />
                    )}
                  </div>
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-5">
                    <div className="border-t border-purple-500/30 pt-4">
                      <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
