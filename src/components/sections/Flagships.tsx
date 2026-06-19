"use client";

import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, ShieldAlert, Award, Compass, Heart, Gem, Star } from "lucide-react";
import { Card } from "../ui/Card";

interface Flagship {
  icon: React.ReactNode;
  title: string;
  badge: string;
  desc: string;
  glow: "cyan" | "violet" | "orange" | "blue";
  bullets: string[];
}

const flagships: Flagship[] = [
  {
    icon: <Lightbulb size={24} className="text-brand-cyan" />,
    title: "Idea Pitching & Grants",
    badge: "Funding",
    desc: "A structured pitching portal allowing RIT students to present concepts directly to KSUM officers, securing seed funding.",
    glow: "cyan",
    bullets: ["Pre-seed grant assistance", "Pitch grooming bootcamps", "Mock investor presentations"]
  },
  {
    icon: <Award size={24} className="text-brand-violet" />,
    title: "Innovation Challenges",
    badge: "Hackathons",
    desc: "National and state-level engineering hackathons pushing students to solve critical industrial problems over 36-hour sprint windows.",
    glow: "violet",
    bullets: ["Incubation prizes", "Direct industry mentorship", "Prototype exhibition booths"]
  },
  {
    icon: <Compass size={24} className="text-brand-orange" />,
    title: "Startup Bootcamps",
    badge: "Business",
    desc: "Rigorous 3-day bootcamps guiding early-stage student innovators through market sizing, business canvas validation, and branding.",
    glow: "orange",
    bullets: ["Lean Canvas validation", "Company registration aids", "IPR & Patent filling advice"]
  },
  {
    icon: <Gem size={24} className="text-brand-blue" />,
    title: "Product Development Lab",
    badge: "Engineering",
    desc: "Hands-on engineering cycles in our maker lab utilizing rapid prototyping kits, sensor rigs, and advanced microcontrollers.",
    glow: "blue",
    bullets: ["24/7 MakerSpace access", "Components lending pool", "3D Printing & CNC workshops"]
  },
  {
    icon: <Star size={24} className="text-brand-cyan" />,
    title: "Founder Talks & Firesides",
    badge: "Inspiration",
    desc: "Conversations with industrial veterans, alumni founders, and startup managers offering real insights into the venture ecosystem.",
    glow: "cyan",
    bullets: ["Unicorn startup case studies", "VC network access", "Alumni entrepreneur directories"]
  },
  {
    icon: <Heart size={24} className="text-brand-violet" />,
    title: "Women in Entrepreneurship",
    badge: "Diversity",
    desc: "Dedicated leadership programs, funding panels, and technical bootcamps to support and scale women-led engineering startups at RIT.",
    glow: "violet",
    bullets: ["Exclusive ideathon events", "Women founder networks", "Sponsorship grants"]
  }
];

export const Flagships: React.FC = () => {
  return (
    <section id="flagships" className="relative py-24 px-4 overflow-hidden bg-brand-dark/20">
      <div className="absolute top-1/2 right-0 h-96 w-96 glow-blob bg-brand-cyan/5 rounded-full" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-3"
          >
            OUR BLUEPRINTS
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black mb-6 tracking-tight"
          >
            Flagship <span className="text-gradient">Initiatives</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg leading-relaxed font-medium"
          >
            Through structured support channels, IEDC RIT operates a comprehensive calendar of events designed to take a student from raw curiosity to building a fully funded startup.
          </motion.p>
        </div>

        {/* Flagships Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {flagships.map((flag, index) => (
            <motion.div
              key={flag.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card glowColor={flag.glow} className="h-full flex flex-col justify-between text-left">
                <div>
                  {/* Badge + Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                      {flag.icon}
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-white/5 border border-white/5 text-zinc-400">
                      {flag.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="text-xl font-bold text-white mb-3 tracking-wide">{flag.title}</h4>
                  
                  {/* Description */}
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-medium">{flag.desc}</p>
                </div>

                {/* Bullet List */}
                <ul className="border-t border-white/5 pt-4 flex flex-col gap-2">
                  {flag.bullets.map((bullet) => (
                    <li key={bullet} className="text-xs font-semibold text-zinc-500 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Flagships;
