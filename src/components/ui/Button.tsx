"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "glow" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 cursor-pointer select-none";
  
  const variants = {
    primary: "bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-violet text-white shadow-lg shadow-brand-cyan/15 hover:shadow-brand-cyan/30 border border-white/10 hover:brightness-110",
    secondary: "glassmorphism text-current hover:bg-white/10 border border-white/10 shadow-sm",
    glow: "bg-white text-brand-dark shadow-xl hover:shadow-brand-cyan/25 hover:bg-zinc-100 hover:scale-105 border border-white/20 text-glow",
    outline: "border border-brand-cyan/30 bg-transparent text-brand-cyan hover:bg-brand-cyan/15 shadow-sm"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs md:text-sm",
    md: "px-6 py-3 text-sm md:text-base",
    lg: "px-8 py-4 text-base md:text-lg"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
};
export default Button;
