"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { certifications } from "@/data/certifications";
import { EASE_CINEMATIC } from "@/styles/animations";

export function CertificationsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="certifications"
      className="section-padding border-t border-[var(--brand-border)] relative overflow-hidden"
    >
      {/* Soft ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(121,40,202,0.05) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="section-container relative" ref={ref}>
        {/* Header */}
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
            className="mb-3"
          >
            <SectionLabel>Certifications</SectionLabel>
          </motion.div>

          <motion.h2
            className="heading-lg"
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_CINEMATIC }}
          >
            Credentials &amp;{" "}
            <span className="text-gradient-primary">Learning</span>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-2xl mx-auto">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.2 + i * 0.12,
                ease: EASE_CINEMATIC,
              }}
              className="group relative h-full"
            >
              {/* Card */}
              <div className="glass-card relative h-full flex items-start gap-4 rounded-sm border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 transition-all duration-300 group-hover:border-[var(--brand-accent)]/40 group-hover:shadow-[0_0_28px_rgba(0,198,255,0.06)]">
                {/* Top accent bar — draws in on hover */}
                <div
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 rounded-t-sm transition-transform duration-500 ease-out group-hover:scale-x-100"
                  style={{
                    background:
                      "linear-gradient(to right, var(--brand-accent), var(--brand-accent-violet))",
                  }}
                />

                {/* Icon */}
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--brand-border)] bg-[var(--brand-bg)] transition-colors duration-300 group-hover:border-[var(--brand-accent)]/40">
                  <Award
                    size={18}
                    className="text-[var(--brand-accent)] transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="heading-sm leading-tight text-[var(--brand-text)]">
                      {cert.name}
                    </h3>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View certificate: ${cert.name}`}
                        className="shrink-0 text-[var(--brand-text-muted)] transition-colors duration-200 hover:text-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] rounded-sm"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="label-mono text-[var(--brand-text-secondary)]">
                      {cert.issuer}
                    </span>
                    <span className="text-[var(--brand-border)]">·</span>
                    <span className="label-mono text-[var(--brand-text-muted)]">
                      {cert.year}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
