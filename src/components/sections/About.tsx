"use client";

import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, Users, Wallet, Globe, Cpu } from "lucide-react";
import { TiltCard } from "../ui/Card";

interface Pillar {
  icon: React.ReactNode;
  title: string;
  description: string;
  glow: "cyan" | "violet" | "orange" | "blue";
  colorClass: string;
}

const pillars: Pillar[] = [
  {
    icon: <Lightbulb size={32} />,
    title: "Innovation",
    description: "Nurturing creative thoughts and solving engineering and societal problems with ground-breaking product concepts.",
    glow: "cyan",
    colorClass: "text-brand-cyan",
  },
  {
    icon: <TrendingUp size={32} />,
    title: "Entrepreneurship",
    description: "Developing robust business models, pitch decks, and leadership skills to transform students into job-creators.",
    glow: "orange",
    colorClass: "text-brand-orange",
  },
  {
    icon: <Users size={32} />,
    title: "Mentorship",
    description: "One-on-one sessions with industry stalwarts, seasoned founders, and expert professors to refine technical and business directions.",
    glow: "violet",
    colorClass: "text-brand-violet",
  },
  {
    icon: <Wallet size={32} />,
    title: "Funding Support",
    description: "Facilitating pre-seed grants, prototype development funds, and venture connections via Kerala Startup Mission (KSUM).",
    glow: "blue",
    colorClass: "text-brand-blue",
  },
  {
    icon: <Globe size={32} />,
    title: "Industry Exposure",
    description: "Direct access to state conferences, technological summits, industrial mentorships, and corporate networking drives.",
    glow: "cyan",
    colorClass: "text-brand-cyan",
  },
  {
    icon: <Cpu size={32} />,
    title: "Product Building",
    description: "Hands-on maker access with IoT prototyping equipment, developer bootcamps, and 24/7 technical laboratory workspaces.",
    glow: "violet",
    colorClass: "text-brand-violet",
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 px-4 overflow-hidden bg-brand-dark/40">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 h-96 w-96 glow-blob bg-brand-cyan/5 rounded-full" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-brand-cyan mb-3"
          >
            WHO WE ARE
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black mb-6 tracking-tight"
          >
            Fostering the Spirit of <span className="text-gradient">Enterprise</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg leading-relaxed font-medium"
          >
            IEDC RIT is a vibrant student innovation community under Kerala Startup Mission (KSUM). Our mission is to transform creative student ideas into working prototypes, stable products, and impactful startups.
          </motion.p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <TiltCard glowColor={pillar.glow} className="h-full flex flex-col items-start text-left">
                {/* Icon Container */}
                <div className={`p-4 rounded-2xl bg-white/5 border border-white/5 mb-6 ${pillar.colorClass}`}>
                  {pillar.icon}
                </div>
                {/* Title */}
                <h4 className="text-xl font-bold text-white mb-3 tracking-wide">{pillar.title}</h4>
                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed font-medium">{pillar.description}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default About;
