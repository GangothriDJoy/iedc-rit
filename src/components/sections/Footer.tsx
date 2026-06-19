"use client";

import React from "react";
import { IEDCRITLogo } from "../ui/Logo";
import { Mail, MapPin } from "lucide-react";
import { Github, Linkedin, Instagram } from "../ui/BrandIcons";

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-white/5 bg-brand-dark/50 dark:bg-brand-dark/50 pt-16 pb-8 px-4 md:px-8">
      {/* Background glow */}
      <div className="absolute right-0 bottom-0 h-96 w-96 glow-blob bg-brand-violet/5 rounded-full" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <IEDCRITLogo className="w-36 h-14" />
            <p className="text-zinc-400 text-sm leading-relaxed mt-2">
              Empowering the next generation of innovators, developers, and entrepreneurs at Rajiv Gandhi Institute of Technology, Kottayam.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 border border-white/5 text-zinc-400 hover:text-brand-cyan hover:bg-white/10 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 border border-white/5 text-zinc-400 hover:text-brand-orange hover:bg-white/10 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 border border-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="mailto:iedc@rit.ac.in"
                className="p-2.5 rounded-full bg-white/5 border border-white/5 text-zinc-400 hover:text-brand-blue hover:bg-white/10 transition-colors"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 tracking-wide">Quick Navigation</h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Home", href: "#home" },
                { label: "About IEDC", href: "#about" },
                { label: "Why Join Us", href: "#why-join" },
                { label: "Events & Sprints", href: "#events" },
                { label: "Projects & Startups", href: "#projects" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-zinc-400 text-sm hover:text-white transition-colors hover:translate-x-1 inline-block transform"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 tracking-wide">Get Involved</h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Our Elite Team", href: "#team" },
                { label: "Event Gallery", href: "#gallery" },
                { label: "Achievements & Awards", href: "#achievements" },
                { label: "Join the Community", href: "#join" },
                { label: "Contact & Location", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-zinc-400 text-sm hover:text-white transition-colors hover:translate-x-1 inline-block transform"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address Info */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 tracking-wide">Find Us</h3>
            <div className="flex flex-col gap-4 text-zinc-400 text-sm">
              <div className="flex gap-3 items-start">
                <MapPin className="shrink-0 text-brand-cyan mt-1" size={16} />
                <p className="leading-relaxed">
                  Innovation and Entrepreneurship Development Centre (IEDC), <br />
                  Rajiv Gandhi Institute of Technology (RIT), <br />
                  Velloor, Pampady, Kottayam, Kerala 686501
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <Mail className="shrink-0 text-brand-cyan" size={16} />
                <a href="mailto:iedc@rit.ac.in" className="hover:text-white transition-colors">
                  iedc@rit.ac.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} IEDC RIT. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-brand-cyan/40 text-zinc-500 hover:text-brand-cyan transition-all duration-300 hover:bg-brand-cyan/5 cursor-pointer"
          >
            <span>Back to Top</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m18 15-6-6-6 6"/>
            </svg>
          </button>
          <p className="md:text-right">
            Designed &amp; Built with ❤️ by the{" "}
            <a href="#team" className="text-brand-cyan hover:underline">
              IEDC Tech Team
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
