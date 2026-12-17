"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { UserButton, useUser } from '@clerk/nextjs';
import { usePathname, useRouter } from 'next/navigation';
import NProgress from 'nprogress';
import logo from '@/image/mm.png';
import { Menu, X, LayoutDashboard, FileQuestion, Info, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RiApps2Line } from "react-icons/ri";
function Header() {
  const router = useRouter();
  const path = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { user, isLoaded } = useUser();

  useEffect(() => {
    NProgress.done();
  }, [path]);

  const navigateTo = (route) => {
    NProgress.start();
    router.push(route);
    setIsOpen(false);
  };

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Questions', href: '/dashboard/questions', icon: FileQuestion },
    { label: 'How it Works?', href: '/dashboard/howItWorks', icon: Info },
    { label: 'Contact Us', href: '/dashboard/contactUs', icon: MessageSquare },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-white/10 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-20 lg:px-36 flex h-20 items-center justify-between">

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-primary focus:outline-none p-2">
            {isOpen ? <X size={28} /> : <RiApps2Line size={28} />}
          </button>
        </div>
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('/dashboard')}>
          <Image src={logo} alt="MockMate Logo" width={180} height={100} className="w-[140px] md:w-[180px] h-auto hover:scale-105 transition-transform" />
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => navigateTo(item.href)}
                  className={`text-sm font-medium transition-all hover:text-primary relative group ${path === item.href ? 'text-primary' : 'text-foreground/70'
                    }`}
                >
                  {item.label}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full ${path === item.href ? 'w-full' : ''
                    }`} />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          {isLoaded && (
            user ? (<div className='flex items-center justify-center gap-2'>
              <UserButton afterSignOutUrl="/" />
              <p className='hidden lg:block text-md font-medium'><span className='text-primary'>Hello,</span> {user.fullName}</p>
            </div>
            ) : (
              <Button onClick={() => navigateTo('/sign-in')} variant="outline" className="border-primary text-primary hover:bg-primary hover:text-background">
                Sign In
              </Button>
            )
          )}

        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass border-b border-white/10 animate-in slide-in-from-top duration-300">
          <ul className="flex flex-col items-center gap-6 py-8">
            {navItems.map((item) => (
              <li key={item.href} className="w-full text-center">
                <button
                  onClick={() => navigateTo(item.href)}
                  className={`text-lg font-medium transition-all ${path === item.href ? 'text-primary' : 'text-foreground/70'
                    }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;
