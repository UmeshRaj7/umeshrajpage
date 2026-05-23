"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface GlitchImageProps extends Omit<ImageProps, "onMouseEnter" | "onMouseLeave"> {
  glitchIntensity?: "low" | "medium" | "high";
}

export function GlitchImage({
  className,
  glitchIntensity = "medium",
  alt,
  ...props
}: GlitchImageProps) {
  const [isHovering, setIsHovering] = useState(false);

  const intensityMap = {
    low: { offset: 2, duration: 0.2 },
    medium: { offset: 4, duration: 0.3 },
    high: { offset: 6, duration: 0.4 },
  };

  const { offset, duration } = intensityMap[glitchIntensity];

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Base image */}
      <Image alt={alt} className="w-full h-full object-cover" {...props} />

      {/* Glitch layers - only on hover */}
      {isHovering && (
        <>
          {/* Red channel offset */}
          <motion.div
            className="absolute inset-0 mix-blend-multiply opacity-70"
            initial={{ x: 0 }}
            animate={{
              x: [0, offset, -offset, offset / 2, 0],
              clipPath: [
                "inset(0 0 80% 0)",
                "inset(20% 0 60% 0)",
                "inset(40% 0 40% 0)",
                "inset(60% 0 20% 0)",
                "inset(0 0 80% 0)",
              ],
            }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}
            style={{ filter: "url(#redChannel)" }}
          >
            <Image alt="" className="w-full h-full object-cover" {...props} />
          </motion.div>

          {/* Cyan channel offset */}
          <motion.div
            className="absolute inset-0 mix-blend-multiply opacity-70"
            initial={{ x: 0 }}
            animate={{
              x: [0, -offset, offset, -offset / 2, 0],
              clipPath: [
                "inset(80% 0 0 0)",
                "inset(60% 0 20% 0)",
                "inset(40% 0 40% 0)",
                "inset(20% 0 60% 0)",
                "inset(80% 0 0 0)",
              ],
            }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}
            style={{ filter: "url(#cyanChannel)" }}
          >
            <Image alt="" className="w-full h-full object-cover" {...props} />
          </motion.div>

          {/* Scanlines */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)",
            }}
          />

          {/* Flicker overlay */}
          <motion.div
            className="absolute inset-0 bg-[var(--brand-accent)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.05, 0, 0.03, 0] }}
            transition={{ duration: duration / 2, repeat: Infinity }}
          />
        </>
      )}

      {/* SVG filters for color channels */}
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="redChannel">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="cyanChannel">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
