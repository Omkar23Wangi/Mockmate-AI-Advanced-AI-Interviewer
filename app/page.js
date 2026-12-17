import React from 'react'
import Footer from './dashboard/_components/Footer'
import Hero from '@/components/Hero'
import { Sparkles, CheckCircle2 } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <Hero />
        
        <section id="how-it-works" className="py-24 glass border-y border-white/5">
          <div className="container mx-auto px-4 md:px-20 lg:px-36">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">How it Works</h2>
              <p className="text-muted-foreground text-lg">Three simple steps to interview success.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <Step 
                num="01" 
                title="Create Your Interview" 
                desc="Provide your job role, description and years of experience to get relevant questions." 
              />
              <Step 
                num="02" 
                title="Record Your Answers" 
                desc="Answer the AI-generated questions in a timed environment to simulate a real interview." 
              />
              <Step 
                num="03" 
                title="Get Feedback" 
                desc="Review your performance with detailed AI feedback on content, tone, and confidence." 
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

function Step({ num, title, desc }) {
  return (
    <div className="flex flex-col items-center text-center group">
      <div className="text-5xl font-black text-primary/10 group-hover:text-primary/20 transition-all mb-4 translate-y-4">
        {num}
      </div>
      <h3 className="text-xl font-bold mb-2 z-10">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">{desc}</p>
    </div>
  )
}
