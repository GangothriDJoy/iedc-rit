"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code, HeartHandshake, ShieldCheck, Flame, Send, Users2 } from "lucide-react";
import { Card } from "../ui/Card";

interface Reason {
  icon: React.ReactNode;
  title: string;
  desc: string;
  glow: "cyan" | "violet" | "orange" | "blue";
}

const reasons: Reason[] = [
  {
    icon: <Code size={24} className="text-brand-cyan" />,
    title: "Build Real Projects",
    desc: "Move past dry textbook theory. Design, code, and manufacture tangible software and hardware products in our 24/7 MakerSpace.",
    glow: "cyan"
  },
  {
    icon: <HeartHandshake size={24} className="text-brand-violet" />,
    title: "Meet Founders & Mentors",
    desc: "Receive raw, direct guidance from alumni startup CEOs, veteran venture capitalists, and tech leaders who have built massive platforms.",
    glow: "violet"
  },
  {
    icon: <Flame size={24} className="text-brand-orange" />,
    title: "Hackathons & Sprints",
    desc: "Test your skills under high pressure in our college hackathons and ideation sprints, competing for massive cash prizes and recognition.",
    glow: "orange"
  },
  {
    icon: <ShieldCheck size={24} className="text-brand-blue" />,
    title: "Get Startup Exposure",
    desc: "Discover how to raise seed funding, patent your intellectual property, and register your college project as a legal private limited company.",
    glow: "blue"
  },
  {
    icon: <Send size={24} className="text-brand-cyan" />,
    title: "Pitch Your Ideas",
    desc: "Gain stage confidence. Pitch your concepts at state-level contests like KSUM's Idea Fest and win pre-seed grant disbursements.",
    glow: "cyan"
  },
  {
    icon: <Users2 size={24} className="text-brand-violet" />,
    title: "Collaborate with Elite Talents",
    desc: "Surround yourself with the brightest minds in RIT. Find your co-founders, development partners, and lifelong creative friends.",
    glow: "violet"
  }
];

export const WhyJoin: React.FC = () => {
  return (
    <section id="why-join" className="relative py-24 px-4 overflow-hidden bg-brand-dark/20">
      <div className="absolute bottom-0 right-0 h-96 w-96 glow-blob bg-brand-violet/5 rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-brand-violet mb-3"
          >
            THE COMMUNITY ADVANTAGE
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black mb-6 tracking-tight"
          >
            Why Innovators <span className="text-gradient">Choose</span> IEDC
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg leading-relaxed font-medium"
          >
            We don't do boring lectures. We build, break, pitch, and scale. Joining IEDC RIT gives you access to resources that change the trajectory of your college life.
          </motion.p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card glowColor={reason.glow} className="h-full flex flex-col items-start text-left">
                {/* Header Icon + Title */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 shrink-0">
                    {reason.icon}
                  </div>
                  <h4 className="text-lg font-bold text-white tracking-wide">{reason.title}</h4>
                </div>
                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed font-medium">{reason.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default WhyJoin;
