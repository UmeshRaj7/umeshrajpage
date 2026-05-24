"use client";

import { useState, useEffect, useRef } from "react";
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

function generateTiles(gridSize: number) {
  const tileWidth = 100 / gridSize;
  const tileHeight = 100 / gridSize;
  const result = [];
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 8 + Math.random() * 15;
      const rotation = (Math.random() - 0.5) * 20;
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
        delay: (row + col) * 0.02,
      });
    }
  }
  return result;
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
  const [tiles] = useState(() => generateTiles(gridSize));
  const containerRef = useRef<HTMLDivElement>(null);

  // ── Mobile tap detection ────────────────────────────────────────
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(hover: none)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(hover: none)");
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // When shattered on mobile, reset on next tap anywhere outside
  useEffect(() => {
    if (!isMobile || !isHovered) return;
    const reset = () => setIsHovered(false);
    const timer = setTimeout(() => {
      document.addEventListener("click", reset, { once: true });
    }, 0);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", reset);
    };
  }, [isMobile, isHovered]);

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-visible cursor-pointer", className)}
      style={{ width, height }}
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      onClick={(e) => {
        if (!isMobile) return;
        e.stopPropagation();
        setIsHovered(prev => !prev);
      }}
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
            {/* Full image positioned so this tile shows its correct portion */}
            <div
              style={{
                position: "absolute",
                width: `${gridSize * 100}%`,
                height: `${gridSize * 100}%`,
                left: `-${tile.col * 100}%`,
                top: `-${tile.row * 100}%`,
              }}
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
                sizes={`${width}px`}
              />
            </div>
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
