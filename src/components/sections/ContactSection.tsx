"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Mail, Code2, Link2, BookOpen, ArrowUpRight, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { siteConfig } from "@/config/site";
import { EASE_CINEMATIC } from "@/styles/animations";

const socialLinks = [
  { label: "GitHub", href: siteConfig.author.github, icon: Code2 },
  { label: "LinkedIn", href: siteConfig.author.linkedin, icon: Link2 },
  { label: "Medium", href: siteConfig.author.medium, icon: BookOpen },
];

const INPUT_CLASS =
  "rounded-sm border border-[var(--brand-border)] bg-[var(--brand-bg)] px-4 py-3 text-sm text-[var(--brand-text)] placeholder:text-[var(--brand-text-muted)] focus:border-[var(--brand-accent)] focus:outline-none transition-colors duration-200 w-full";

export function ContactSection() {
  const headRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });
  const formInView = useInView(formRef, { once: true, margin: "-60px" });

  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          subject: `Portfolio contact from ${fields.name}`,
          from_name: fields.name,
          ...fields,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setFields({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="section-padding entry-gallery relative overflow-hidden"
    >
      {/* Ambient base glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 55% at 50% 100%, rgba(0,198,255,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="section-container relative">
        {/* Header — centered */}
        <div ref={headRef} className="mb-20 text-center">
          {/* Section Number — fade up */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
            className="mb-4"
          >
            <span 
              className="font-mono text-7xl font-bold select-none"
              style={{ 
                color: "transparent",
                WebkitTextStroke: "1px rgba(0, 198, 255, 0.5)",
              }}
            >
              08
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC, delay: 0.1 }}
            className="mb-4"
          >
            <SectionLabel>Contact</SectionLabel>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            animate={headInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.95, ease: EASE_CINEMATIC, delay: 0.15 }}
            className="heading-lg text-brand-text max-w-3xl mx-auto"
          >
            Let&apos;s build something{" "}
            <span className="text-gradient-primary">remarkable.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={headInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, ease: EASE_CINEMATIC, delay: 0.28 }}
            className="mt-5 text-lg text-brand-text-secondary leading-relaxed max-w-xl mx-auto"
          >
            Selectively open to the right opportunities, collaborations, and
            conversations. If what you&apos;re building matters — reach out.
          </motion.p>
        </div>

        {/* Two-column body */}
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20 items-start">
          {/* Left — direct contact */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={headInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, ease: EASE_CINEMATIC, delay: 0.32 }}
            className="flex flex-col gap-10"
          >
            {/* Primary email CTA */}
            <div>
              <p className="label-mono text-brand-text-muted mb-5">Direct</p>
              <motion.a
                href={`mailto:${siteConfig.author.email}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-3 px-6 py-4 rounded-sm bg-brand-accent text-brand-bg font-semibold text-sm transition-shadow duration-300 hover:shadow-[0_0_52px_rgba(0,198,255,0.38)]"
              >
                <Mail size={15} />
                {siteConfig.author.email}
                <ArrowUpRight
                  size={14}
                  className="opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                />
              </motion.a>
            </div>

            {/* Social links */}
            <div>
              <p className="label-mono text-brand-text-muted mb-5">Elsewhere</p>
              <div className="flex flex-col">
                {socialLinks.map(({ label, href, icon: Icon }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -14 }}
                    animate={headInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      ease: EASE_CINEMATIC,
                      delay: 0.44 + i * 0.08,
                    }}
                    whileHover={{ x: 5 }}
                    className="group flex items-center gap-3 py-3 border-b border-brand-border last:border-0 text-brand-text-secondary hover:text-brand-accent transition-colors duration-200"
                  >
                    <Icon size={15} className="shrink-0" />
                    <span className="text-sm">{label}</span>
                    <ArrowUpRight
                      size={12}
                      className="ml-auto opacity-0 group-hover:opacity-50 transition-opacity duration-200"
                    />
                  </motion.a>
                ))}
              </div>
            </div>

            <p className="text-xs text-brand-text-muted leading-relaxed">
              Response time: usually within 24 hours.
              <br />
              No cold pitches, please.
            </p>
          </motion.div>

          {/* Right — contact form */}
          <div ref={formRef}>
            <motion.form
              initial={{ opacity: 0, y: 36 }}
              animate={formInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: EASE_CINEMATIC, delay: 0.15 }}
              onSubmit={handleSubmit}
              className="relative overflow-hidden flex flex-col gap-5 rounded-sm border border-brand-border bg-brand-surface p-8"
            >
              {/* Draw-in top accent bar */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={formInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.7, ease: EASE_CINEMATIC, delay: 0.35 }}
                className="absolute top-0 left-0 h-0.5 w-full origin-left"
                style={{
                  background:
                    "linear-gradient(to right, var(--brand-accent), var(--brand-accent-violet), transparent)",
                }}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="label-mono text-brand-text-muted text-xs">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={fields.name}
                    onChange={(e) =>
                      setFields((f) => ({ ...f, name: e.target.value }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="label-mono text-brand-text-muted text-xs">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="your@email.com"
                    value={fields.email}
                    onChange={(e) =>
                      setFields((f) => ({ ...f, email: e.target.value }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="label-mono text-brand-text-muted text-xs">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="What are you building?"
                  value={fields.message}
                  onChange={(e) =>
                    setFields((f) => ({ ...f, message: e.target.value }))
                  }
                  className={`resize-none ${INPUT_CLASS}`}
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "loading" || status === "success"}
                whileHover={{ scale: status === "idle" ? 1.02 : 1 }}
                whileTap={{ scale: status === "idle" ? 0.97 : 1 }}
                className="group self-start inline-flex items-center gap-2.5 rounded-sm border border-brand-accent px-6 py-3.5 text-sm font-semibold text-brand-accent transition-all duration-200 hover:bg-[rgba(0,198,255,0.07)] hover:shadow-[0_0_32px_rgba(0,198,255,0.15)] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <><Loader2 size={14} className="animate-spin" /> Sending…</>
                ) : status === "success" ? (
                  <><CheckCircle2 size={14} /> Sent!</>
                ) : (
                  <><Send size={14} /> Send Message</>
                )}
              </motion.button>

              <AnimatePresence>
                {status === "success" && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-xs text-[var(--brand-accent)]"
                  >
                    <CheckCircle2 size={12} />
                    Message received — I&apos;ll get back to you within 24 hours.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-xs text-red-400"
                  >
                    <AlertCircle size={12} />
                    Something went wrong. Try emailing me directly.
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
        </div>

        {/* Closing footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={headInView ? { opacity: 1 } : {}}
          transition={{ duration: 1.1, ease: EASE_CINEMATIC, delay: 0.9 }}
          className="mt-24 pt-8 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-text-muted"
        >
          <span className="label-mono">{siteConfig.author.name}</span>
          <span>Built with intention. Shipped with care.</span>
          <span className="label-mono">© {new Date().getFullYear()}</span>
        </motion.div>
      </div>
    </section>
  );
}
