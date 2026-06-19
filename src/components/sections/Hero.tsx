"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Sparkles, Rocket } from "lucide-react";
import { ParticleBackground } from "../effects/ParticleBackground";
import { Button } from "../ui/Button";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
}

const StatItem: React.FC<StatItemProps> = ({ value, suffix, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalDuration = 2000; // 2 seconds
    const incrementTime = Math.max(Math.floor(totalDuration / end), 30);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 40); // Count up in steps
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, isInView]);

  return (
    <div ref={ref} className="flex flex-col items-center p-4">
      <span className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-violet text-glow select-none">
        {count}
        {suffix}
      </span>
      <span className="text-xs md:text-sm font-semibold tracking-wider text-zinc-500 uppercase mt-2">
        {label}
      </span>
    </div>
  );
};

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-24 pb-16 px-4 bg-grid-pattern"
    >
      {/* Dynamic Canvas Particles */}
      <ParticleBackground />

      {/* Decorative Neon Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 h-[400px] w-[400px] rounded-full glow-blob bg-brand-cyan/10" />
      <div className="absolute bottom-1/3 right-1/4 h-[500px] w-[500px] rounded-full glow-blob bg-brand-violet/10 animate-pulse-slow" />

      <div className="max-w-5xl mx-auto text-center z-10 flex flex-col items-center justify-center">
        {/* Sparkle Badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glassmorphism border-brand-cyan/20 text-brand-cyan text-xs font-bold uppercase tracking-widest mb-8 shadow-lg shadow-brand-cyan/5"
        >
          <Sparkles size={14} className="animate-spin-slow" />
          <span>INNOVATION ENGINE OF RIT KOTTAYAM</span>
        </motion.div>

        {/* Big Bold Headline */}
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6"
        >
          Where Ideas <br />
          Become <span className="text-gradient text-glow">Impact</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="max-w-2xl text-base md:text-xl text-zinc-400 leading-relaxed mb-10 font-medium px-4"
        >
          IEDC RIT empowers innovators, builders, creators, and future founders at Rajiv Gandhi Institute of Technology, Kottayam.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full max-w-md px-6 mb-16"
        >
          <Button variant="primary" className="w-full sm:w-auto flex items-center gap-2" size="lg" onClick={() => window.location.href = '#join'}>
            Join IEDC <Rocket size={16} />
          </Button>
          <Button variant="secondary" className="w-full sm:w-auto" size="lg" onClick={() => window.location.href = '#events'}>
            Explore Events
          </Button>
          <Button variant="outline" className="w-full sm:w-auto flex items-center gap-2" size="lg" onClick={() => window.location.href = '#contact'}>
            Pitch Your Idea <ArrowRight size={16} />
          </Button>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 bg-white/5 border border-white/5 backdrop-blur-md rounded-3xl p-6 shadow-xl shadow-brand-dark/10"
        >
          <StatItem value={45} suffix="+" label="Events Run" />
          <StatItem value={1200} suffix="+" label="Innovators" />
          <StatItem value={30} suffix="+" label="Active Projects" />
          <StatItem value={15} suffix="+" label="Mentors Network" />
        </motion.div>
      </div>
    </section>
  );
};
export default Hero;
