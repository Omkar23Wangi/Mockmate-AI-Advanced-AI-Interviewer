"use client"
import React, { useState } from 'react'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'
import NProgress from 'nprogress'
import { Sparkles, ArrowRight, Zap, Shield, Cpu } from 'lucide-react'
import logo from "@/image/mmlogo2.png";
import Image from 'next/image'
function Hero() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/30 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px] animate-pulse-slow" />
            </div>

            <div className="container mx-auto px-4 text-center z-10">
                <div className='flex items-center justify-center '>
                    <Image src={logo} alt="MockMate Logo" width={200} height={200} className="mb-4" />
                </div>



                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                    Master Your Interviews with <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-shimmer bg-[length:200%_auto]">
                        AI Precision
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                    The most advanced AI-powered mock interview platform. Practice, record, and get instant professional feedback to land your dream job.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button
                        size="lg"
                        loading={loading}
                        onClick={() => {
                            setLoading(true);
                            NProgress.start();
                            router.push('/dashboard');
                        }}
                        className="group px-8 h-14 text-lg bg-primary hover:bg-primary/90 text-background font-semibold transition-all hover:scale-105 neon-glow"
                    >
                        Get Started Free
                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={() => {
                            const element = document.getElementById('how-it-works');
                            element?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-8 h-14 text-lg border-white/10 hover:bg-white/5 transition-all"
                    >
                        Watch Demo
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-4xl mx-auto">
                    <div className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                            <Cpu size={24} />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Advanced AI</h3>
                        <p className="text-sm text-muted-foreground">Personalized questions based on your job description and role.</p>
                    </div>
                    <div className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group">
                        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform">
                            <Zap size={24} />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Instant Feedback</h3>
                        <p className="text-sm text-muted-foreground">Get detailed analysis of your answers with improvement tips.</p>
                    </div>
                    <div className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                            <Shield size={24} />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Secure & Private</h3>
                        <p className="text-sm text-muted-foreground">Your recordings and data are encrypted and private to you.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
