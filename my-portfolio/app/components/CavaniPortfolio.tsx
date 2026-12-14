"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { NAV_ITEMS, PROFILE, SectionId } from "../data/portfolioData";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import Header from "./Header";
import HomeSection from "./HomeSection";
import NewsSection from "./NewsSection";
import PortfolioSection from "./PortfolioSection";
import ServiceSection from "./ServiceSection";

const VALID_SECTIONS = new Set<SectionId>(NAV_ITEMS.map((item) => item.id));

function parseHashSection(): SectionId {
  if (typeof window === "undefined") return "home";
  const raw = window.location.hash.replace("#", "").toLowerCase() as SectionId;
  return VALID_SECTIONS.has(raw) ? raw : "home";
}

export default function CavaniPortfolio() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const rightPaneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncFromHash = () => {
      setActiveSection(parseHashSection());
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleSelectSection = useCallback((section: SectionId) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${section}`);
    }
    if (rightPaneRef.current) {
      rightPaneRef.current.scrollTo({ top: 0, behavior: "smooth" });
    } else if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#333333] font-body selection:bg-[#333333] selection:text-white">
      <Header
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      {/* Cavani Framed Main Stage */}
      <main className="pt-[62px] pb-[56px] lg:pt-0 lg:pb-0 lg:fixed lg:top-[70px] lg:bottom-[70px] lg:left-[70px] lg:right-[70px] bg-[#F6FBFF] flex flex-col lg:flex-row lg:overflow-hidden">
        {/* Left Fixed Author / Architect Image Panel (Cavani 40% Split) */}
        <div
          className={`relative w-full lg:w-[40%] lg:h-full bg-[#1a1a1d] overflow-hidden shrink-0 ${
            activeSection === "home" ? "h-[280px] sm:h-[340px]" : "hidden lg:block"
          }`}
        >
          <Image
            src="/images/architect-hero.jpg"
            alt={`${PROFILE.fullName} — Mobile Solutions Architect`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-center grayscale contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/15" />

          {/* Subtle Architectural Identity Overlay */}
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-xs border border-white/20 text-[10px] font-heading uppercase tracking-[0.22em] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Available for Architecture Leadership</span>
            </div>
            <p className="font-heading text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-white/90">
              {PROFILE.tagline}
            </p>
            <p className="text-[11px] sm:text-xs text-white/65 mt-1">
              Kotlin · Jetpack Compose · Clean/MVI · Node.js · AWS · Agentic AI
            </p>
          </div>
        </div>

        {/* Right Dynamic Section Stage (Cavani 60% Split) */}
        <div
          ref={rightPaneRef}
          className="w-full lg:w-[60%] lg:h-full lg:overflow-y-auto cavani-scroll bg-[#F6FBFF]"
        >
          <div key={activeSection} className="min-h-full animate-section-in">
            {activeSection === "home" && (
              <HomeSection onSelectSection={handleSelectSection} />
            )}
            {activeSection === "about" && <AboutSection />}
            {activeSection === "portfolio" && <PortfolioSection />}
            {activeSection === "service" && <ServiceSection />}
            {activeSection === "news" && <NewsSection />}
            {activeSection === "contact" && <ContactSection />}
          </div>
        </div>
      </main>

      <Footer onSelectSection={handleSelectSection} />
    </div>
  );
}
