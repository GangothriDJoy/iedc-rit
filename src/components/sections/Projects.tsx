"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Tag, Users, ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import { Card } from "../ui/Card";
import { cn } from "@/lib/utils";

export const Projects: React.FC = () => {
  const statusBadges = {
    Prototype: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    MVP: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",
    Incubated: "bg-violet-500/10 text-violet-400 border border-violet-500/20",
    Funded: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  };

  return (
    <section id="projects" className="relative py-24 px-4 overflow-hidden bg-brand-dark/40">
      <div className="absolute bottom-1/4 left-1/4 h-96 w-96 glow-blob bg-brand-violet/5 rounded-full" />
      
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
            PORTFOLIO & VENTURES
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black mb-6 tracking-tight"
          >
            Incubated <span className="text-gradient">Startups</span> & Projects
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg leading-relaxed font-medium"
          >
            Discover the next generation of deep-tech, green energy, and software platforms engineered by RIT students inside our campus pre-incubator.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <Card glowColor="violet" className="h-full flex flex-col justify-between p-0 overflow-hidden group">
                {/* Project Image */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Status Badge */}
                  <span className={cn(
                    "absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md",
                    statusBadges[project.status]
                  )}>
                    {project.status}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 md:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Domain & Title */}
                    <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-wider mb-3">
                      <Tag size={12} className="text-brand-violet" />
                      <span>{project.domain}</span>
                    </div>

                    <h4 className="text-xl font-bold text-white mb-3 tracking-wide group-hover:text-brand-cyan transition-colors">
                      {project.name}
                    </h4>

                    <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-medium">
                      {project.description}
                    </p>

                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-white/5 border border-white/5 text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Team Members & Link */}
                  <div className="border-t border-white/5 pt-4 flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2 text-zinc-500 text-xs font-semibold">
                      <Users size={14} className="text-brand-violet" />
                      <span className="truncate max-w-[150px]">{project.team.join(", ")}</span>
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-brand-cyan hover:text-white transition-colors"
                      >
                        <span>Demo</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Projects;
