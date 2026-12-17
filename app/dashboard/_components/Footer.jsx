import React from 'react'
import Image from 'next/image'
import logo from "@/image/mmlogo.png";

import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

function Footer() {
  return (
    <footer className="w-full glass border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 md:px-20 lg:px-36 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Image src={logo} alt="MockMate Logo" width={80} height={80} className="mb-4" />
            <p className="text-muted-foreground text-sm max-w-xs">
              Empowering candidates to ace their interviews with AI-driven mock sessions and personalized feedback.
            </p>
          </div>

          <div>
            <h4 className="text-primary font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/dashboard" className="hover:text-primary transition-colors">Dashboard</a></li>
              <li><a href="/dashboard/questions" className="hover:text-primary transition-colors">Questions</a></li>
              <li><a href="/dashboard/howItWorks" className="hover:text-primary transition-colors">How it Works</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-primary font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 glass rounded-full hover:text-primary transition-all"><Github size={20} /></a>
              <a href="#" className="p-2 glass rounded-full hover:text-primary transition-all"><Twitter size={20} /></a>
              <a href="#" className="p-2 glass rounded-full hover:text-primary transition-all"><Linkedin size={20} /></a>
              <a href="#" className="p-2 glass rounded-full hover:text-primary transition-all"><Mail size={20} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2025 MockMate AI. All Rights Reserved.
          </p>

        </div>
      </div>
    </footer>
  )
}

export default Footer
