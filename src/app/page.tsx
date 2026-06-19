"use client";

import React, { useState } from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyJoin from "@/components/sections/WhyJoin";
import Events from "@/components/sections/Events";
import Flagships from "@/components/sections/Flagships";
import Projects from "@/components/sections/Projects";
import Team from "@/components/sections/Team";
import Gallery from "@/components/sections/Gallery";
import Achievements from "@/components/sections/Achievements";
import Mentors from "@/components/sections/Mentors";
import JoinForm from "@/components/sections/JoinForm";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import CursorGlow from "@/components/effects/CursorGlow";
import Loader from "@/components/effects/Loader";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Cinematic Logo drawing Loader */}
      <Loader onComplete={() => setLoading(false)} />
      
      {!loading && (
        <div className="relative min-h-screen flex flex-col bg-brand-dark text-white selection:bg-brand-cyan/30 selection:text-brand-cyan">
          {/* Mouse follow radial glow on desktop */}
          <CursorGlow />
          
          {/* Header Navbar */}
          <Navbar />
          
          {/* Main Sections */}
          <main className="flex-1">
            <Hero />
            <About />
            <WhyJoin />
            <Events />
            <Flagships />
            <Projects />
            <Team />
            <Gallery />
            <Achievements />
            <Mentors />
            <JoinForm />
            <Contact />
          </main>
          
          {/* Footer details */}
          <Footer />
        </div>
      )}
    </>
  );
}
