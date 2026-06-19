"use client";

import React, { useRef, useState, MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: "cyan" | "violet" | "orange" | "blue" | "none";
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  glowColor = "none",
  className,
  children,
  ...props
}) => {
  const glowStyles = {
    none: "",
    cyan: "hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:border-brand-cyan/30",
    violet: "hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] hover:border-brand-violet/30",
    orange: "hover:shadow-[0_0_30px_rgba(255,87,34,0.15)] hover:border-brand-orange/30",
    blue: "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:border-brand-blue/30",
  };

  return (
    <div
      className={cn(
        "glassmorphism rounded-3xl p-6 md:p-8 transition-all duration-500 hover:scale-[1.01] hover:-translate-y-0.5 relative overflow-hidden group",
        glowStyles[glowColor],
        className
      )}
      {...props}
    >
      {/* Soft overlay inside */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50 pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export const TiltCard: React.FC<CardProps> = ({
  glowColor = "cyan",
  className,
  children,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const glowStyles = {
    none: "",
    cyan: "hover:shadow-[0_0_40px_rgba(6,182,212,0.2)] hover:border-brand-cyan/40",
    violet: "hover:shadow-[0_0_40px_rgba(139,92,246,0.2)] hover:border-brand-violet/40",
    orange: "hover:shadow-[0_0_40px_rgba(255,87,34,0.2)] hover:border-brand-orange/40",
    blue: "hover:shadow-[0_0_40px_rgba(59,130,246,0.2)] hover:border-brand-blue/40",
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse position relative to card center (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    // Set rotation degrees (max 10 degrees tilt)
    setRotateY(mouseX * 12);
    setRotateX(-mouseY * 12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "glassmorphism rounded-3xl p-6 md:p-8 transition-transform duration-200 ease-out relative overflow-hidden group select-none cursor-pointer",
        glowStyles[glowColor],
        className
      )}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: "preserve-3d",
      }}
      {...props}
    >
      {/* Light sweep reflection */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      {/* Nested container preserving 3D for children */}
      <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
        {children}
      </div>
    </div>
  );
};
