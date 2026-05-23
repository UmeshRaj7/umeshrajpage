"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GraduationCap, BookOpen, Award, Medal, FileText, Pen, Star, Trophy } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { GlowCard } from "@/components/shared/GlowCard";
import { education } from "@/data/education";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer } from "@/styles/animations";

// Floating education icons configuration
const floatingIcons = [
  { Icon: BookOpen, x: "5%", y: "15%", size: 28, delay: 0, rotation: -15 },
  { Icon: Pen, x: "92%", y: "20%", size: 24, delay: 0.2, rotation: 20 },
  { Icon: Award, x: "8%", y: "75%", size: 32, delay: 0.4, rotation: -10 },
  { Icon: Medal, x: "88%", y: "65%", size: 26, delay: 0.6, rotation: 15 },
  { Icon: FileText, x: "15%", y: "45%", size: 22, delay: 0.8, rotation: -20 },
  { Icon: Trophy, x: "85%", y: "40%", size: 30, delay: 1.0, rotation: 10 },
  { Icon: Star, x: "10%", y: "90%", size: 20, delay: 1.2, rotation: 25 },
  { Icon: GraduationCap, x: "90%", y: "85%", size: 28, delay: 1.4, rotation: -5 },
];

// Animated floating icon component
function FloatingIcon({ 
  Icon, 
  x, 
  y, 
  size, 
  delay, 
  rotation 
}: { 
  Icon: typeof BookOpen; 
  x: string; 
  y: string; 
  size: number; 
  delay: number;
  rotation: number;
}) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0, rotate: rotation - 20 }}
      whileInView={{ opacity: 1, scale: 1, rotate: rotation }}
      viewport={{ once: true }}
      transition={{ 
        delay, 
        duration: 0.8,
        type: "spring",
        stiffness: 100,
      }}
    >
      <motion.div
        animate={{ 
          y: [0, -10, 0],
          rotate: [rotation, rotation + 5, rotation],
        }}
        transition={{ 
          duration: 4 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Icon 
          size={size} 
          className="text-[var(--brand-accent)]"
          style={{ 
            filter: "drop-shadow(0 0 8px var(--brand-accent))",
            opacity: 0.4,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

// Animated progress bar for percentage
function PercentageBar({ percentage, delay }: { percentage: number; delay: number }) {
  return (
    <div className="relative h-2 w-full bg-[var(--brand-surface)] rounded-full overflow-hidden">
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{
          background: "linear-gradient(90deg, var(--brand-accent), var(--brand-accent-violet))",
        }}
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ 
          delay: delay + 0.3, 
          duration: 1.2, 
          ease: [0.16, 1, 0.3, 1] 
        }}
      />
      {/* Animated glow effect */}
      <motion.div
        className="absolute inset-y-0 w-8 rounded-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(0,198,255,0.5), transparent)",
        }}
        initial={{ left: "-10%" }}
        whileInView={{ left: "110%" }}
        viewport={{ once: true }}
        transition={{ 
          delay: delay + 0.5, 
          duration: 1.5, 
          ease: "easeInOut" 
        }}
      />
    </div>
  );
}

// Education card component
function EducationCard({ 
  item, 
  index 
}: { 
  item: typeof education[0]; 
  index: number;
}) {
  const delay = index * 0.15;
  
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      className="relative"
    >
      <GlowCard className="p-6 h-full">
        {/* Degree badge */}
        <div className="flex items-start justify-between mb-4">
          <motion.div
            className="flex items-center gap-3"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.2, duration: 0.5 }}
          >
            <div 
              className="w-14 h-14 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, var(--brand-accent), var(--brand-accent-violet))",
                boxShadow: "0 4px 20px var(--brand-accent)/30",
              }}
            >
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="label-mono text-[var(--brand-accent)] text-sm">
                {item.shortName}
              </span>
              <h3 className="heading-sm text-[var(--brand-text)] leading-tight">
                {item.degree}
              </h3>
            </div>
          </motion.div>
          
          {/* Grade badge */}
          <motion.div
            className="text-right"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ 
              delay: delay + 0.4, 
              type: "spring", 
              stiffness: 200 
            }}
          >
            <div 
              className="px-3 py-1.5 rounded-lg text-lg font-bold"
              style={{
                background: "var(--brand-surface)",
                border: "1px solid var(--brand-border)",
                color: "var(--brand-accent)",
              }}
            >
              {item.grade}
            </div>
          </motion.div>
        </div>
        
        {/* Institution & Duration */}
        <motion.div
          className="flex items-center gap-2 mb-3 text-[var(--brand-text-secondary)] text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.3 }}
        >
          <BookOpen className="w-4 h-4" />
          <span>{item.institution}</span>
          <span className="text-[var(--brand-text-muted)]">•</span>
          <span>{item.duration}</span>
        </motion.div>
        
        {/* Description */}
        <p className="text-[var(--brand-text-secondary)] text-sm mb-4 leading-relaxed">
          {item.description}
        </p>
        
        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="label-mono text-xs text-[var(--brand-text-muted)]">
              Performance
            </span>
            <span className="text-[var(--brand-accent)] font-semibold text-sm">
              {item.percentage}%
            </span>
          </div>
          <PercentageBar percentage={item.percentage} delay={delay} />
        </div>
        
        {/* Highlights */}
        <div className="space-y-2">
          <span className="label-mono text-xs text-[var(--brand-text-muted)] flex items-center gap-2">
            <Award className="w-3 h-3" />
            Highlights
          </span>
          <ul className="space-y-1.5">
            {item.highlights.map((highlight, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-2 text-sm text-[var(--brand-text-secondary)]"
                initial={{ x: -10, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: delay + 0.5 + i * 0.1 }}
              >
                <Star className="w-3 h-3 mt-1 text-[var(--brand-accent)] flex-shrink-0" />
                <span>{highlight}</span>
              </motion.li>
            ))}
          </ul>
        </div>
        
        {/* Decorative corner elements */}
        <div className="absolute top-3 right-3 w-16 h-16 pointer-events-none opacity-10">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M95 5 L95 40 M60 5 L95 5"
              stroke="var(--brand-accent)"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>
      </GlowCard>
    </motion.div>
  );
}

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  
  // Parallax for decorative elements
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  
  return (
    <section 
      ref={sectionRef}
      id="education" 
      className="section-padding border-t border-[var(--brand-border)] relative overflow-hidden"
    >
      {/* Floating education icons */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingIcons.map((icon, i) => (
          <FloatingIcon key={i} {...icon} />
        ))}
      </div>
      
      {/* Background decorative elements */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: bgY }}
      >
        {/* Large faded graduation cap */}
        <div 
          className="absolute -right-20 top-1/4 w-96 h-96 opacity-[0.03]"
          style={{
            background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2300C6FF'%3E%3Cpath d='M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z'/%3E%3C/svg%3E") center/contain no-repeat`,
          }}
        />
        
        {/* Scattered dots pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <defs>
            <pattern id="eduDots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="var(--brand-border)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#eduDots)" />
        </svg>
      </motion.div>
      
      <div className="section-container relative z-10">
        <AnimatedSection>
          {/* Section header */}
          <div className="mb-16 text-center">
            <SectionLabel>Academic Journey</SectionLabel>
            
            <motion.div
              className="flex items-center justify-center gap-4 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <BookOpen className="w-8 h-8 text-[var(--brand-accent)]" />
              </motion.div>
              
              <h2 className="heading-lg">
                Building the{" "}
                <span className="text-gradient-primary">Foundation</span>
              </h2>
              
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <GraduationCap className="w-8 h-8 text-[var(--brand-accent-violet)]" />
              </motion.div>
            </motion.div>
            
            <motion.p
              className="text-[var(--brand-text-secondary)] max-w-2xl mx-auto text-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              A decade of continuous learning, from foundational programming concepts 
              to advanced software architecture and AI systems.
            </motion.p>
          </div>
          
          {/* Education cards grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {education.map((item, index) => (
              <EducationCard key={item.id} item={item} index={index} />
            ))}
          </motion.div>
          
          {/* Bottom decorative timeline */}
          <motion.div
            className="mt-16 flex items-center justify-center gap-4"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[var(--brand-accent)]" />
              <span className="label-mono text-[var(--brand-text-muted)] text-xs">2013</span>
            </div>
            <div 
              className="flex-1 h-0.5 max-w-md"
              style={{
                background: "linear-gradient(90deg, var(--brand-accent), var(--brand-accent-violet), var(--brand-accent))",
              }}
            />
            <div className="flex items-center gap-2">
              <span className="label-mono text-[var(--brand-text-muted)] text-xs">2021</span>
              <div className="w-3 h-3 rounded-full bg-[var(--brand-accent-violet)]" />
            </div>
          </motion.div>
          
          {/* Motivational quote */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
            <blockquote className="text-[var(--brand-text-muted)] italic text-sm max-w-lg mx-auto">
              <Pen className="w-4 h-4 inline-block mr-2 -mt-1" />
              &ldquo;Education is not the filling of a pail, but the lighting of a fire.&rdquo;
              <span className="block mt-2 not-italic text-[var(--brand-text-secondary)]">
                — W.B. Yeats
              </span>
            </blockquote>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
