"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ShatterImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  gridSize?: number; // Number of tiles per row/column (default 4 = 16 tiles)
}

export function ShatterImage({
  src,
  alt,
  width,
  height,
  className,
  gridSize = 4,
}: ShatterImageProps) {
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Generate tile data with random offsets for shatter effect
  const tiles = useMemo(() => {
    const tileWidth = 100 / gridSize;
    const tileHeight = 100 / gridSize;
    const result = [];

    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        // Random direction and distance for shatter
        const angle = Math.random() * Math.PI * 2;
        const distance = 8 + Math.random() * 15; // 8-23px offset
        const rotation = (Math.random() - 0.5) * 20; // -10 to 10 degrees

        result.push({
          id: `${row}-${col}`,
          row,
          col,
          x: col * tileWidth,
          y: row * tileHeight,
          width: tileWidth,
          height: tileHeight,
          offsetX: Math.cos(angle) * distance,
          offsetY: Math.sin(angle) * distance,
          rotation,
          delay: (row + col) * 0.02, // Staggered animation
        });
      }
    }
    return result;
  }, [gridSize]);

  return (
    <div
      className={cn("relative overflow-visible cursor-pointer", className)}
      style={{ width, height }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow effect behind */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(0,198,255,0.15), rgba(121,40,202,0.15))",
          filter: "blur(20px)",
        }}
        animate={{
          opacity: isHovered ? 0.8 : 0.3,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Shattered tiles container */}
      <div className="relative w-full h-full rounded-2xl overflow-hidden">
        {tiles.map((tile) => (
          <motion.div
            key={tile.id}
            className="absolute overflow-hidden"
            style={{
              left: `${tile.x}%`,
              top: `${tile.y}%`,
              width: `${tile.width}%`,
              height: `${tile.height}%`,
            }}
            animate={
              prefersReducedMotion
                ? {}
                : isHovered
                ? {
                    x: tile.offsetX,
                    y: tile.offsetY,
                    rotate: tile.rotation,
                    scale: 0.92,
                  }
                : {
                    x: 0,
                    y: 0,
                    rotate: 0,
                    scale: 1,
                  }
            }
            transition={{
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
              delay: isHovered ? tile.delay : (gridSize * 2 - tile.row - tile.col) * 0.015,
            }}
          >
            {/* Each tile shows a portion of the full image */}
            <div
              className="relative w-full h-full"
              style={{
                // Position the background to show the correct portion
                backgroundImage: `url(${src})`,
                backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
                backgroundPosition: `${tile.col * (100 / (gridSize - 1))}% ${tile.row * (100 / (gridSize - 1))}%`,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Border overlay - stays intact */}
      <motion.div
        className="absolute inset-0 rounded-2xl border-2 pointer-events-none"
        style={{
          borderColor: "rgba(0, 198, 255, 0.2)",
        }}
        animate={{
          borderColor: isHovered ? "rgba(0, 198, 255, 0.5)" : "rgba(0, 198, 255, 0.2)",
          boxShadow: isHovered
            ? "0 0 40px rgba(0, 198, 255, 0.3), inset 0 0 20px rgba(0, 198, 255, 0.1)"
            : "0 0 20px rgba(0, 198, 255, 0.1)",
        }}
        transition={{ duration: 0.4 }}
      />

      {/* Hidden actual image for SEO/accessibility */}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="sr-only"
        priority
      />
    </div>
  );
}
