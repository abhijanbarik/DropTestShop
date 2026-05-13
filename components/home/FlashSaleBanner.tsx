"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, Clock } from "lucide-react";
import { motion } from "framer-motion";

function getTimeRemaining() {
  // Set a target time 8 hours from initial render (simulated flash sale)
  const now = new Date();
  const end = new Date();
  end.setHours(23, 59, 59, 999);

  const diff = end.getTime() - now.getTime();
  if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0 };

  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
        <span className="text-xl md:text-2xl font-bold font-heading text-white tabular-nums">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-[10px] font-medium text-white/70 mt-1 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

export default function FlashSaleBanner() {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setMounted(true);
    setTimeLeft(getTimeRemaining());

    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Don't render countdown until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <section aria-label="Flash sale">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl mx-4 md:mx-0"
        >
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-red-500 to-pink-600" />

          {/* Decorative circles */}
          <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/10" />
          <div className="absolute top-1/2 right-1/4 w-20 h-20 rounded-full bg-white/5" />

          {/* Content */}
          <div className="relative px-6 py-8 md:px-10 md:py-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              {/* Left side */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                  <span className="text-sm font-bold text-yellow-300 uppercase tracking-wider">
                    Flash Sale
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold font-heading text-white leading-tight">
                  Up to 60% OFF
                </h2>
                <p className="text-sm text-white/80 max-w-xs">
                  Grab the hottest deals before they're gone. Limited stock
                  available!
                </p>
                <Link
                  href="/products?sale=true"
                  className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-xl bg-white text-orange-600 text-sm font-bold hover:bg-white/90 transition-opacity mt-1 shadow-lg shadow-black/10"
                >
                  Shop Sale
                </Link>
              </div>

              {/* Right side — Countdown placeholder */}
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-white/70 hidden md:block" />
                <div className="flex items-center gap-2 md:gap-3">
                  <CountdownUnit value={0} label="Hrs" />
                  <span className="text-xl font-bold text-white/60 -mt-4">
                    :
                  </span>
                  <CountdownUnit value={0} label="Min" />
                  <span className="text-xl font-bold text-white/60 -mt-4">
                    :
                  </span>
                  <CountdownUnit value={0} label="Sec" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section aria-label="Flash sale">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl mx-4 md:mx-0"
      >
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-red-500 to-pink-600" />

        {/* Decorative circles */}
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/10" />
        <div className="absolute top-1/2 right-1/4 w-20 h-20 rounded-full bg-white/5" />

        {/* Content */}
        <div className="relative px-6 py-8 md:px-10 md:py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Left side */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                <span className="text-sm font-bold text-yellow-300 uppercase tracking-wider">
                  Flash Sale
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold font-heading text-white leading-tight">
                Up to 60% OFF
              </h2>
              <p className="text-sm text-white/80 max-w-xs">
                Grab the hottest deals before they&apos;re gone. Limited stock
                available!
              </p>
              <Link
                href="/products?sale=true"
                className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-xl bg-white text-orange-600 text-sm font-bold hover:bg-white/90 transition-opacity mt-1 shadow-lg shadow-black/10"
              >
                Shop Sale
              </Link>
            </div>

            {/* Right side — Countdown */}
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-white/70 hidden md:block" />
              <div className="flex items-center gap-2 md:gap-3">
                <CountdownUnit value={timeLeft.hours} label="Hrs" />
                <span className="text-xl font-bold text-white/60 -mt-4">
                  :
                </span>
                <CountdownUnit value={timeLeft.minutes} label="Min" />
                <span className="text-xl font-bold text-white/60 -mt-4">
                  :
                </span>
                <CountdownUnit value={timeLeft.seconds} label="Sec" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
