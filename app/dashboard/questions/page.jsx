'use client'

import React, { useState } from 'react'

const faqs = [
  {
    question: 'Are the interview questions tailored to my job role?',
    answer:
      'Yes! Choose your desired position and our AI generates interview questions specifically tailored to that role, industry, and experience level.',
  },
  {
    question: 'Can I answer questions using voice or text?',
    answer:
      'Absolutely! You can respond using text or voice to make the experience as realistic and flexible as possible.',
  },
  {
    question: 'How is my performance evaluated?',
    answer:
      'Our AI analyzes your responses based on accuracy, relevance, clarity, and confidence — providing a detailed breakdown of strengths and areas to improve.',
  },
  {
    question: 'Can I retake the interview?',
    answer:
      'Yes, you can practice as many times as you want and track your progress over time to see how you improve.',
  },
  {
    question: 'Is this suitable for all experience levels?',
    answer:
      'Absolutely! Whether youre a beginner or an experienced professional, MockMate AI adapts the difficulty to suit your background.',
  },
]

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div
      className={`glass futuristic-border rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-primary/50 neon-glow' : 'hover:border-primary/30'
        }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="text-sm sm:text-base font-semibold text-foreground">
          {question}
        </span>
        <span
          className={`flex-shrink-0 text-primary text-lg font-bold transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'
            }`}
        >
          +
        </span>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
          } overflow-hidden`}
      >
        <p className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-primary/10 pt-3">
          {answer}
        </p>
      </div>
    </div>
  )
}

function QuestionsPage() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-10">
      <div className="text-center mb-12">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase mb-2">
          Got Questions?
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
          Frequently Asked{' '}
          <span className="text-primary text-glow">Questions</span>
        </h1>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
          Everything you need to know about MockMate AI and how it helps you prepare.
        </p>
      </div>

      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        {faqs.map((faq, i) => (
          <FAQItem
            key={i}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === i}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
    </div>
  )
}

export default QuestionsPage
