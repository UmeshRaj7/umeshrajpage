"use client";

import { useState, useCallback } from "react";
import { useEffect } from "react";

/**
 * Tracks which section is currently in view.
 * Returns the section id (from nav items).
 */
export function useActiveSection(): string {
  const [activeSection, setActiveSection] = useState("hero");

  const handleScroll = useCallback(() => {
    const sections = [
      "hero", "about", "skills", "experience", 
      "projects", "repos", "writing", "personal", "contact"
    ];
    
    const scrollY = window.scrollY + window.innerHeight / 3;
    
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = document.getElementById(sections[i]);
      if (section && section.offsetTop <= scrollY) {
        setActiveSection(sections[i]);
        break;
      }
    }
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return activeSection;
}
