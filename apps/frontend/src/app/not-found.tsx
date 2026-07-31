"use client";

import { useState, useEffect } from "react";
import { Mail, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  // Actually implement email handling logic
  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail("");
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Dark overlay with subtle texture */}
      <div className="absolute inset-0 bg-black opacity-40"></div>

      {/* Subtle gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-neutral-950 opacity-60"></div>
      <Link href="/" className="absolute top-10 left-10">
        <ArrowLeft color="white" width={36} height={36} />
      </Link>
      <div
        className={`relative z-10 text-center max-w-3xl transition-all duration-1000 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Logo/Brand */}
        <div className="mb-12">
          <h1 className="text-7xl md:text-8xl font-bold text-white mb-4 tracking-tight">
            Coming Soon
          </h1>
        </div>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-neutral-300 mb-4 font-light max-w-2xl mx-auto">
          Something amazing is in the works. Be the first to know when we
          launch.
        </p>

        {/* Email form */}
        <div className="max-w-md mx-auto mb-16">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-500 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-12 pr-4 py-4 rounded-full bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-600 transition-all"
              />
            </div>
            <button
              onClick={handleSubmit}
              className="px-8 py-4 bg-white text-neutral-900 rounded-full font-semibold hover:bg-neutral-100 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              {submitted ? (
                <span>Thanks!</span>
              ) : (
                <>
                  Submit
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
