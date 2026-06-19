"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface InfiniteMarqueeProps {
  className?: string;
  speed?: "slow" | "normal" | "fast";
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  children: React.ReactNode;
}

export const InfiniteMarquee: React.FC<InfiniteMarqueeProps> = ({
  className,
  speed = "normal",
  direction = "left",
  pauseOnHover = true,
  children,
}) => {
  const speedClasses = {
    fast: "animation-duration-[20s]",
    normal: "animation-duration-[35s]",
    slow: "animation-duration-[60s]",
  };

  const directionClass = direction === "right" ? "reverse" : "normal";

  return (
    <div
      className={cn(
        "group flex overflow-hidden p-2 select-none mask-image-[linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
        className
      )}
      style={{
        maskImage: "linear-gradient(to right, transparent, white 15%, white 85%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, white 15%, white 85%, transparent)",
      }}
    >
      <div
        className={cn(
          "flex min-w-full shrink-0 items-center justify-around gap-12 md:gap-16 animate-marquee",
          speedClasses[speed],
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{
          animationDirection: directionClass,
        }}
      >
        {children}
      </div>
      {/* Duplicate child array for continuous looping effect */}
      <div
        aria-hidden="true"
        className={cn(
          "flex min-w-full shrink-0 items-center justify-around gap-12 md:gap-16 animate-marquee",
          speedClasses[speed],
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{
          animationDirection: directionClass,
        }}
      >
        {children}
      </div>
    </div>
  );
};
export default InfiniteMarquee;
