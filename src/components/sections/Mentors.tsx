"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, ShieldAlert } from "lucide-react";
import { Linkedin } from "../ui/BrandIcons";
import { KSUMLogo, IEDCKeralaLogo, RITLogo } from "../ui/Logo";
import { InfiniteMarquee } from "../ui/InfiniteMarquee";
import { Card } from "../ui/Card";

interface Mentor {
  name: string;
  role: string;
  affiliation: string;
  image: string;
  linkedin: string;
}

const mentors: Mentor[] = [
  {
    name: "Dr. Ramesh Kumar P",
    role: "IEDC Nodal Officer",
    affiliation: "Govt. Engineering College, RIT Kottayam",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Arun George",
    role: "Alumni Mentor / Co-Founder",
    affiliation: "Synthia Technologies (Incubated at KSUM)",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Divya Philip",
    role: "Industry Advisor",
    affiliation: "Senior Product Manager, Stripe",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Kiran R S",
    role: "Technical Mentor",
    affiliation: "Staff Engineer, Google Cloud",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
    linkedin: "https://linkedin.com",
  },
];

export const Mentors: React.FC = () => {
  return (
    <section id="mentors" className="relative py-24 px-4 overflow-hidden bg-brand-dark/40">
      <div className="absolute top-1/3 left-1/4 h-96 w-96 glow-blob bg-brand-violet/5 rounded-full" />
      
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
            NETWORK & SUPPORT
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black mb-6 tracking-tight"
          >
            Mentors & <span className="text-gradient">Ecosystem</span> Partners
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg leading-relaxed font-medium"
          >
            We operate in close collaboration with Kerala Startup Mission (KSUM), connecting RIT students with a global network of alumni founders and technical leaders.
          </motion.p>
        </div>

        {/* Partners Infinite Logo Marquee */}
        <div className="w-full bg-white/5 border border-white/5 backdrop-blur-md rounded-3xl p-6 md:p-10 mb-20 shadow-xl overflow-hidden">
          <h4 className="text-center text-xs font-black tracking-widest text-zinc-500 uppercase mb-8">
            OFFICIAL ECOSYSTEM AFFILIATIONS
          </h4>
          <InfiniteMarquee speed="normal" className="flex items-center">
            <KSUMLogo className="h-10 md:h-14 w-auto text-white" />
            <IEDCKeralaLogo className="h-10 md:h-14 w-auto text-white" />
            <RITLogo className="h-10 md:h-14 w-auto text-white" />
          </InfiniteMarquee>
        </div>

        {/* Mentors Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {mentors.map((mentor, index) => (
            <motion.div
              key={mentor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card glowColor="cyan" className="h-full flex flex-col justify-between text-left p-6">
                <div>
                  {/* Photo */}
                  <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-6 bg-zinc-800 border border-white/5">
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  {/* Name details */}
                  <h4 className="text-lg font-bold text-white tracking-wide">{mentor.name}</h4>
                  <p className="text-xs font-bold text-brand-cyan uppercase mt-1 tracking-wider">
                    {mentor.role}
                  </p>
                  <p className="text-zinc-500 text-xs mt-2 font-medium leading-relaxed">
                    {mentor.affiliation}
                  </p>
                </div>

                {/* Contact LinkedIn */}
                <div className="border-t border-white/5 pt-4 mt-6 flex items-center">
                  <a
                    href={mentor.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
                  >
                    <Linkedin size={14} className="text-brand-cyan" />
                    <span>Connect Profile</span>
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Mentors;
