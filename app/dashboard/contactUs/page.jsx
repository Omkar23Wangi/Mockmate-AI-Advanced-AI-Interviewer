"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { toast } from "sonner";
import { LoaderCircle, Mail, MessageSquare, User, Send, CheckCircle2, MapPin } from "lucide-react";

export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [succeeded, setSucceeded] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      toast.success("Message sent successfully!");
      setSucceeded(true);
    } catch (err) {
      toast.error(err.message || "Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (succeeded) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
        <div className="glass border border-white/10 rounded-3xl p-10 max-w-md w-full text-center flex flex-col items-center gap-5 shadow-2xl animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mb-2 inset-0 neon-glow">
            <CheckCircle2 className="w-14 h-14 text-primary drop-shadow-[0_0_15px_rgba(131,236,217,0.5)]" />
          </div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Message Sent!</h1>
          <p className="text-muted-foreground leading-relaxed">
            Thank you for reaching out. We've received your message and will get back to you shortly.
          </p>
          <Link href="/dashboard" className="w-full mt-4">
            <Button className="w-full h-12 rounded-xl text-lg bg-primary hover:bg-primary/90 text-background font-bold transition-all hover:scale-105 neon-glow">
              Return to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        <div className="flex flex-col justify-center space-y-8 lg:pr-10 relative">
          <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse-slow" />

          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Connect</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
              Have questions or feedback? We'd love to hear from you. Fill out the form and our team will get back to you within 24 hours.
            </p>
          </div>

          <div className="space-y-5 pt-4">
            <div className="flex items-center gap-5 glass border border-white/5 p-5 rounded-2xl hover:border-primary/30 transition-all hover:scale-[1.02] group">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                <Mail className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Email Us</h3>
                <p className="text-muted-foreground">support@mockmate.ai</p>
              </div>
            </div>

            <div className="flex items-center gap-5 glass border border-white/5 p-5 rounded-2xl hover:border-accent/30 transition-all hover:scale-[1.02] group">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                <MapPin className="w-7 h-7 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Headquarters</h3>
                <p className="text-muted-foreground">Karve Naka, Karad</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -z-10" />

          <form onSubmit={handleSubmit} className="flex flex-col gap-y-7 relative z-10 w-full max-w-md mx-auto lg:max-w-none">
            <div className="w-full flex justify-center lg:hidden mb-2">
              <h3 className="text-2xl font-bold tracking-tight text-foreground">Send a Message</h3>
            </div>

            <div className="flex flex-col gap-y-2">
              <label htmlFor="name" className="text-sm font-semibold text-foreground/90 ml-1">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Tony Stark"
                  required
                  className="w-full h-14 pl-12 pr-4 bg-black/40 border border-white/10 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:bg-black/60 shadow-inner"
                />
              </div>
            </div>

            <div className="flex flex-col gap-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-foreground/90 ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g. tonystark3000@gmail.com"
                  required
                  className="w-full h-14 pl-12 pr-4 bg-black/40 border border-white/10 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:bg-black/60 shadow-inner"
                />
              </div>
            </div>

            <div className="flex flex-col gap-y-2">
              <label htmlFor="message" className="text-sm font-semibold text-foreground/90 ml-1">Your Message</label>
              <div className="relative group">
                <div className="absolute top-4 left-0 pl-4 pointer-events-none">
                  <MessageSquare className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How can we help you today?"
                  required
                  className="w-full pl-12 pr-4 py-4 bg-black/40 border border-white/10 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all hover:bg-black/60 resize-none shadow-inner"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 h-14 rounded-2xl bg-primary text-[#1d272f] text-lg font-bold transition-all hover:bg-primary/90 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 neon-glow mt-4"
            >
              {submitting ? (
                <LoaderCircle className="h-6 w-6 animate-spin text-[#1d272f]" />
              ) : (
                <>
                  Send Message
                  <Send className="w-5 h-5 ml-1" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
