"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ArrowUpRight } from "lucide-react";
import { eventsData, EventItem } from "@/data/events";
import { Card } from "../ui/Card";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "all", label: "All Events" },
  { id: "workshops", label: "Workshops" },
  { id: "hackathons", label: "Hackathons" },
  { id: "ideathons", label: "Ideathons" },
  { id: "talks", label: "Talks" },
  { id: "bootcamps", label: "Bootcamps" },
  { id: "competitions", label: "Competitions" },
];

export const Events: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredEvents = activeTab === "all"
    ? eventsData
    : eventsData.filter((event) => event.category === activeTab);

  const statusColors = {
    upcoming: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    ongoing: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    completed: "bg-zinc-500/10 text-zinc-400 border border-zinc-500/20",
  };

  return (
    <section id="events" className="relative py-24 px-4 overflow-hidden bg-brand-dark/40">
      <div className="absolute top-1/3 left-1/3 h-[500px] w-[500px] rounded-full glow-blob bg-brand-cyan/5" />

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
            ACTIVITIES & TIMELINE
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black mb-6 tracking-tight"
          >
            Empowerment Through <span className="text-gradient">Action</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg leading-relaxed font-medium"
          >
            From midnight coding sprints to funding pitch decks, our events help you build skills that matter. Select a category below to explore.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-start md:justify-center items-center overflow-x-auto pb-4 mb-12 gap-2 no-scrollbar">
          <div className="flex bg-white/5 border border-white/5 p-1.5 rounded-full backdrop-blur-md shrink-0">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative px-5 py-2.5 rounded-full text-xs md:text-sm font-bold tracking-wide transition-colors duration-300 cursor-pointer select-none",
                    isActive ? "text-white" : "text-zinc-400 hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeEventTab"
                      className="absolute inset-0 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-full shadow-md shadow-brand-cyan/15"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Event Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <Card glowColor="cyan" className="h-full flex flex-col justify-between p-0 overflow-hidden group">
                  <div className="relative h-48 w-full overflow-hidden">
                    {/* Event Banner */}
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Status Badge */}
                    <span className={cn(
                      "absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md",
                      statusColors[event.status]
                    )}>
                      {event.status}
                    </span>
                  </div>

                  <div className="p-6 md:p-8 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Date details */}
                      <div className="flex items-center gap-2 text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-3">
                        <Calendar size={14} className="text-brand-cyan" />
                        <span>{event.date}</span>
                      </div>
                      
                      {/* Title */}
                      <h4 className="text-xl font-bold text-white mb-3 tracking-wide leading-tight group-hover:text-brand-cyan transition-colors">
                        {event.title}
                      </h4>
                      
                      {/* Short Description */}
                      <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-medium">
                        {event.description}
                      </p>
                    </div>

                    {/* Action button */}
                    <div>
                      <a
                        href={event.link}
                        className={cn(
                          "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors",
                          event.status === "upcoming"
                            ? "text-brand-cyan hover:text-white"
                            : "text-zinc-500 cursor-not-allowed"
                        )}
                      >
                        <span>{event.status === "upcoming" ? "Register Now" : "Sprint Completed"}</span>
                        {event.status === "upcoming" && <ArrowUpRight size={14} />}
                      </a>
                    </div>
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
export default Events;
