"use client";
import { SignUp } from "@clerk/nextjs";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import Image from "next/image";
import logo from '@/image/mm.png';
export default function Page() {
  const { isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isSignedIn) {
      router.push("/dashboard");
    }
  }, [isSignedIn, router]);

  return (
    <div className="auth-page-wrapper">
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />
      <div className="auth-orb auth-orb-3" />

      <div className="auth-content">
        <div className="auth-brand mt-5">
          <Image src={logo} alt="MockMate Logo" width={180} height={100} className="hover:scale-105 transition-transform" />
        </div>
        <p className="auth-tagline">Your AI-powered interview coach</p>
        <SignUp afterSignInUrl="/dashboard" />
      </div>

      <style jsx>{`
        .auth-page-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: hsl(206, 24%, 15%);
          background-image:
            radial-gradient(circle at 50% 50%, rgba(133, 235, 217, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(61, 137, 141, 0.1) 0%, transparent 40%);
          position: relative;
          overflow: hidden;
        }

        .auth-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          animation: floatOrb 8s ease-in-out infinite;
        }
        .auth-orb-1 {
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(133, 235, 217, 0.30) 0%, transparent 70%);
          top: -120px;
          left: -120px;
          animation-delay: 0s;
        }
        .auth-orb-2 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(61, 137, 141, 0.25) 0%, transparent 70%);
          bottom: -100px;
          right: -100px;
          animation-delay: -3s;
        }
        .auth-orb-3 {
          width: 280px;
          height: 280px;
          background: radial-gradient(circle, rgba(133, 235, 217, 0.18) 0%, transparent 70%);
          top: 45%;
          left: 65%;
          animation-delay: -5s;
        }

        @keyframes floatOrb {
          0%, 100% { transform: translateY(0px) scale(1); }
          33%       { transform: translateY(-28px) scale(1.06); }
          66%       { transform: translateY(18px) scale(0.97); }
        }

        .auth-content {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .auth-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 2px;
        }
        .auth-brand-icon {
          font-size: 1.4rem;
          color: hsl(169, 73%, 72%);
        }
        .auth-brand-name {
          font-size: 1.6rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          background: linear-gradient(135deg, hsl(169, 73%, 72%), hsl(183, 40%, 60%));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .auth-tagline {
          font-size: 0.82rem;
          color: rgba(220, 230, 230, 0.45);
          margin-bottom: 20px;
          letter-spacing: 0.03em;
        }
      `}</style>
    </div>
  );
}