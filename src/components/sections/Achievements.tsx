"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Milestone, Map, CircleDollarSign } from "lucide-react";
import { achievementsData, AchievementItem } from "@/data/achievements";
import { Card } from "../ui/Card";
import { cn } from "@/lib/utils";

export const Achievements: React.FC = () => {
  const getIcon = (category: AchievementItem["category"]) => {
    switch (category) {
      case "award":
        return <Award size={20} className="text-brand-orange" />;
      case "milestone":
        return <Milestone size={20} className="text-brand-cyan" />;
      case "summit":
        return <Map size={20} className="text-brand-violet" />;
      case "funding":
        return <CircleDollarSign size={20} className="text-brand-blue" />;
      default:
        return <Award size={20} className="text-white" />;
    }
  };

  const getBorderColor = (category: AchievementItem["category"]) => {
    switch (category) {
      case "award":
        return "border-brand-orange/30";
      case "milestone":
        return "border-brand-cyan/30";
      case "summit":
        return "border-brand-violet/30";
      case "funding":
        return "border-brand-blue/30";
      default:
        return "border-white/10";
    }
  };

  return (
    <section id="achievements" className="relative py-24 px-4 overflow-hidden bg-brand-dark/40">
      <div className="absolute top-1/2 left-1/4 h-96 w-96 glow-blob bg-brand-cyan/5 rounded-full" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-brand-cyan mb-3"
          >
            OUR JOURNEY & VICTORIES
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black mb-6 tracking-tight"
          >
            Milestones & <span className="text-gradient">Achievements</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg leading-relaxed font-medium"
          >
            From winning national hackathons to establishing dedicated hardware spaces, we take pride in the legacy built by RIT student creators.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand-cyan via-brand-violet to-brand-orange/20 -translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-12 md:space-y-16">
            {achievementsData.map((ach, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={ach.id}
                  className={cn(
                    "relative flex flex-col md:flex-row items-start",
                    isEven ? "md:flex-row-reverse" : ""
                  )}
                >
                  {/* Timeline node dot */}
                  <div className="absolute left-4 md:left-1/2 top-6 h-8 w-8 rounded-full border border-white/10 bg-brand-dark flex items-center justify-center -translate-x-1/2 z-10 shadow-lg shadow-black/80">
                    <div className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-brand-cyan to-brand-violet" />
                  </div>

                  {/* Spacer or Card content */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                    >
                      <Card
                        className={cn(
                          "border",
                          getBorderColor(ach.category)
                        )}
                        glowColor={ach.category === "award" ? "orange" : ach.category === "funding" ? "blue" : "cyan"}
                      >
                        {/* Header Details */}
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-sm font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-blue text-glow">
                            {ach.year}
                          </span>
                          <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                            {getIcon(ach.category)}
                          </div>
                        </div>

                        {/* Title */}
                        <h4 className="text-lg md:text-xl font-bold text-white mb-3 tracking-wide leading-tight">
                          {ach.title}
                        </h4>

                        {/* Description */}
                        <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                          {ach.description}
                        </p>
                      </Card>
                    </motion.div>
                  </div>
                  
                  {/* Blank space on the other side */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Achievements;
