"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail } from "lucide-react";
import { Linkedin, Github, Instagram } from "../ui/BrandIcons";
import { teamData, departments, TeamMember, DepartmentType } from "@/data/team";
import { Card } from "../ui/Card";
import { cn } from "@/lib/utils";

export const Team: React.FC = () => {
  const [activeDept, setActiveDept] = useState<DepartmentType | "All">("Executive");

  const filteredTeam = activeDept === "All"
    ? teamData
    : teamData.filter((member) => member.department === activeDept);

  return (
    <section id="team" className="relative py-24 px-4 overflow-hidden bg-brand-dark/40">
      <div className="absolute top-1/2 left-0 h-96 w-96 glow-blob bg-brand-violet/5 rounded-full animate-pulse-slow" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-brand-cyan mb-3"
          >
            OUR CATALYSTS
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black mb-6 tracking-tight"
          >
            The Elite <span className="text-gradient">ExeCom</span> Team
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg leading-relaxed font-medium"
          >
            Meet the ambitious team of student developers, designers, operations specialists, and leads driving the innovation waves at RIT Kottayam.
          </motion.p>
        </div>

        {/* Department Filters */}
        <div className="flex justify-start md:justify-center items-center overflow-x-auto pb-4 mb-12 gap-2 no-scrollbar">
          <div className="flex bg-white/5 border border-white/5 p-1.5 rounded-full backdrop-blur-md shrink-0">
            {["All", ...departments].map((dept) => {
              const isActive = activeDept === dept;
              return (
                <button
                  key={dept}
                  onClick={() => setActiveDept(dept as any)}
                  className={cn(
                    "relative px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-colors duration-300 cursor-pointer select-none",
                    isActive ? "text-white" : "text-zinc-400 hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTeamTab"
                      className="absolute inset-0 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{dept === "Design & Creative" ? "Creative" : dept === "Operations & Content" ? "Operations" : dept}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Team Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredTeam.map((member) => (
              <motion.div
                key={member.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <Card glowColor="cyan" className="h-full flex flex-col p-3 overflow-hidden group">
                  {/* Avatar Container */}
                  <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-4 bg-zinc-800 border border-white/5">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Social Hover Overlay */}
                    <div className="absolute inset-0 bg-brand-dark/70 backdrop-blur-xs flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/10 hover:bg-brand-cyan/20 hover:text-brand-cyan text-white transition-colors"
                        aria-label="LinkedIn"
                      >
                        <Linkedin size={16} />
                      </a>
                      {member.github && (
                        <a
                          href={member.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full bg-white/10 hover:bg-white hover:text-brand-dark text-white transition-colors"
                          aria-label="GitHub"
                        >
                          <Github size={16} />
                        </a>
                      )}
                      {member.instagram && (
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full bg-white/10 hover:bg-brand-orange/20 hover:text-brand-orange text-white transition-colors"
                          aria-label="Instagram"
                        >
                          <Instagram size={16} />
                        </a>
                      )}
                      <a
                        href={`mailto:${member.email}`}
                        className="p-2 rounded-full bg-white/10 hover:bg-brand-blue/20 hover:text-brand-blue text-white transition-colors"
                        aria-label="Email"
                      >
                        <Mail size={16} />
                      </a>
                    </div>
                  </div>

                  {/* Bio details */}
                  <div className="text-center px-2 pb-2">
                    <h4 className="text-sm md:text-base font-bold text-white tracking-wide truncate group-hover:text-brand-cyan transition-colors">
                      {member.name}
                    </h4>
                    <p className="text-[10px] md:text-xs font-semibold text-zinc-500 tracking-wider uppercase mt-1">
                      {member.role}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
export default Team;
