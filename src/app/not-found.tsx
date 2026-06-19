"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-brand-dark text-white px-4 overflow-hidden select-none">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full glow-blob bg-brand-cyan/5 blur-3xl animate-pulse-slow" />
      <div className="absolute top-1/3 left-1/3 h-[300px] w-[300px] rounded-full glow-blob bg-brand-violet/5 blur-2xl" />

      <div className="max-w-md text-center z-10 space-y-8">
        {/* Animated Compass Icon */}
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="mx-auto w-24 h-24 rounded-3xl bg-white/5 border border-white/5 flex items-center justify-center text-brand-cyan shadow-xl shadow-brand-cyan/5"
        >
          <Compass size={48} className="animate-pulse" />
        </motion.div>

        {/* Text Details */}
        <div className="space-y-3">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-violet to-brand-orange text-glow"
          >
            404
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl md:text-2xl font-extrabold text-white tracking-wide"
          >
            Sector Not Found
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-zinc-400 text-sm md:text-base leading-relaxed font-medium"
          >
            The coordinates you requested do not exist in this sector. Perhaps this project is still in development or has moved to another node.
          </motion.p>
        </div>

        {/* Back Home CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link href="/" passHref legacyBehavior>
            <Button variant="primary" className="inline-flex items-center gap-2 px-6 py-3">
              <ArrowLeft size={16} />
              <span>Back to Base Orbit</span>
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
