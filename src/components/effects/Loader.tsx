"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [startFade, setStartFade] = useState(false);

  useEffect(() => {
    // Stage 1: Animation runs
    const timer = setTimeout(() => {
      setStartFade(true);
    }, 2500);

    // Stage 2: Finish and unmount
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Framer motion path variants for drawing
  const pathVariants: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
      },
    },
  };

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.2,
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const dotVariants: Variants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (customDelay: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: customDelay,
        type: "spring",
        stiffness: 150,
      },
    }),
  };

  return (
    <AnimatePresence>
      {!startFade && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-dark"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <div className="relative flex flex-col items-center">
            {/* Custom SVG logo designed for drawing */}
            <svg
              width="220"
              height="120"
              viewBox="0 0 220 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-48 h-24 md:w-64 md:h-32"
            >
              {/* Drawing ascending staircase outline with exact dimensions */}
              <motion.path
                d="M 125,92 L 125,81 L 145,81 L 145,70 L 165,70 L 165,59 L 185,59 L 185,70 L 165,70 L 165,81 L 145,81 L 145,92 Z"
                stroke="#12B8E6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                variants={pathVariants}
                initial="hidden"
                animate="visible"
              />

              {/* Animate Orange Dots */}
              {/* Top Dot (#FF6B2C) centered above 'I' */}
              <motion.circle
                cx="16"
                cy="8"
                r="5.5"
                className="fill-brand-orange"
                variants={dotVariants}
                custom={1.6}
                initial="hidden"
                animate="visible"
              />

              {/* Bottom Dot (#FF6B2C) at bottom-right of staircase */}
              <motion.circle
                cx="195"
                cy="86"
                r="5.5"
                className="fill-brand-orange"
                variants={dotVariants}
                custom={1.8}
                initial="hidden"
                animate="visible"
              />

              {/* Animated Typography */}
              {/* "IEDC" */}
              <motion.text
                x="6"
                y="46"
                className="fill-white"
                style={{
                  fontFamily: "'Montserrat', 'Poppins', 'Arial Black', system-ui, sans-serif",
                  fontSize: "46px",
                  fontWeight: 900,
                  letterSpacing: "-1.5px",
                }}
                variants={textVariants}
                initial="hidden"
                animate="visible"
              >
                IEDC
              </motion.text>

              {/* "RIT" */}
              <motion.text
                x="6"
                y="92"
                className="fill-white"
                style={{
                  fontFamily: "'Montserrat', 'Poppins', 'Arial Black', system-ui, sans-serif",
                  fontSize: "46px",
                  fontWeight: 900,
                  letterSpacing: "1px",
                }}
                variants={textVariants}
                initial="hidden"
                animate="visible"
              >
                RIT
              </motion.text>
            </svg>

            {/* Glowing Ring Underneath */}
            <motion.div
              className="absolute -bottom-4 h-1 w-24 rounded-full bg-brand-cyan blur-sm"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 0.6 }}
              transition={{ delay: 0.8, duration: 1 }}
            />
            
            {/* Slogan */}
            <motion.p
              className="mt-6 text-sm tracking-[0.3em] uppercase text-zinc-500 font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 1.4, duration: 0.6 }}
            >
              Where Ideas Become Impact
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default Loader;
