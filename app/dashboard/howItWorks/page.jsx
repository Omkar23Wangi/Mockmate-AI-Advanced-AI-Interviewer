import React from 'react'

const steps = [
  {
    number: '01',
    title: 'Select Your Job Role',
    description:
      'Choose your desired position to receive AI-generated interview questions tailored specifically to that role and industry.',
    icon: '🎯',
  },
  {
    number: '02',
    title: 'Start the Mock Interview',
    description:
      'Answer questions in real-time using text or voice input. Experience a realistic, pressure-free interview environment.',
    icon: '🎙️',
  },
  {
    number: '03',
    title: 'Get Instant AI Feedback',
    description:
      'Receive detailed analysis on your answers — including ratings, corrections, and clear areas for improvement.',
    icon: '🤖',
  },
  {
    number: '04',
    title: 'Improve & Repeat',
    description:
      'Review AI suggestions, refine your responses, and retake the interview to sharpen your performance.',
    icon: '🔁',
  },
  {
    number: '05',
    title: 'Track Your Progress',
    description:
      'Monitor your overall rating and improvement trends across multiple sessions to stay motivated.',
    icon: '📈',
  },
]

function HowItWorksPage() {
  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-10">
      <div className="text-center mb-12">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase mb-2">
          Simple Process
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
          How It{' '}
          <span className="text-primary text-glow">Works</span>
        </h1>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
          From setup to feedback in minutes — here's your path to interview mastery.
        </p>
      </div>

      <div className="max-w-2xl mx-auto flex flex-col gap-5">
        {steps.map((step, index) => (
          <div
            key={step.number}
            className="glass futuristic-border rounded-xl p-5 flex items-start gap-4 transition-all duration-300 hover:neon-glow hover:border-primary/50"
          >
            <div className="flex-shrink-0 flex flex-col items-center gap-1">
              <span className="text-2xl">{step.icon}</span>
              <span className="text-xs font-bold text-primary/60 tracking-widest">
                {step.number}
              </span>
            </div>

            <div className="w-px self-stretch bg-primary/20 mr-1" />

            <div>
              <h2 className="text-base font-semibold text-foreground mb-1">
                {step.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HowItWorksPage
