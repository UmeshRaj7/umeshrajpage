"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { EASE_CINEMATIC } from "@/styles/animations";

export function ResumeSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="resume"
      className="section-padding border-t border-[var(--brand-border)] relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(121,40,202,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="section-container relative" ref={ref}>
        <div className="flex flex-col items-center text-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
          >
            <SectionLabel>Resume</SectionLabel>
          </motion.div>

          <motion.h2
            className="heading-lg"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_CINEMATIC }}
          >
            Want the full picture?
          </motion.h2>

          <motion.p
            className="text-[var(--brand-text-secondary)] text-base max-w-md"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE_CINEMATIC }}
          >
            Download my resume for a complete overview of my experience, skills,
            and accomplishments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE_CINEMATIC }}
          >
            <a
              href="/resume.pdf"
              download="Umesh_Raj_Reddy_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--brand-accent)] bg-transparent px-7 py-3 text-sm font-medium text-[var(--brand-accent)] transition-all duration-200 hover:bg-[var(--brand-accent)] hover:text-[var(--brand-bg)] hover:shadow-[0_0_20px_rgba(0,198,255,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
