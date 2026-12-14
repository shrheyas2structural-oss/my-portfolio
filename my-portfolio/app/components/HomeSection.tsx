"use client";

import React, { useEffect, useState } from "react";
import { PROFILE, SectionId } from "../data/portfolioData";
import { IconArrowRight } from "./Icons";

interface HomeSectionProps {
  onSelectSection: (section: SectionId) => void;
}

export default function HomeSection({ onSelectSection }: HomeSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PROFILE.headlineRoles[roleIndex];

    if (!isDeleting && typedLength < currentRole.length) {
      const timer = setTimeout(() => setTypedLength((n) => n + 1), 55);
      return () => clearTimeout(timer);
    }

    if (!isDeleting && typedLength === currentRole.length) {
      const pause = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(pause);
    }

    if (isDeleting && typedLength > 0) {
      const timer = setTimeout(() => setTypedLength((n) => n - 1), 30);
      return () => clearTimeout(timer);
    }

    if (isDeleting && typedLength === 0) {
      const next = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % PROFILE.headlineRoles.length);
      }, 220);
      return () => clearTimeout(next);
    }
  }, [roleIndex, typedLength, isDeleting]);

  const currentRoleText = PROFILE.headlineRoles[roleIndex].slice(0, typedLength);

  return (
    <section className="min-h-full flex flex-col justify-center py-10 sm:py-16 px-6 sm:px-12 lg:px-16">
      <div className="max-w-2xl">
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.28em] text-[#7D7789] mb-4">
          {PROFILE.location} · {PROFILE.experienceYears}
        </p>

        <h1 className="font-heading text-[32px] sm:text-[48px] xl:text-[56px] font-bold uppercase leading-[1.08] tracking-tight text-[#333333]">
          {PROFILE.firstName}
          <span className="block text-[20px] sm:text-[26px] xl:text-[30px] font-semibold tracking-[0.14em] text-[#7D7789] mt-2">
            {PROFILE.lastName}
          </span>
        </h1>

        {/* Cavani signature horizontal divider */}
        <span className="inline-block w-[70px] h-[5px] bg-[#333333] mt-7 mb-6" />

        {/* Animated typing role headline */}
        <div className="min-h-[38px] sm:min-h-[44px] flex items-center">
          <h2 className="font-heading text-[18px] sm:text-[24px] font-light text-[#7D7789]">
            <span className="mr-2">I&apos;m a</span>
            <b className="font-semibold text-[#333333]">
              {currentRoleText}
              <span className="inline-block w-[2px] h-[22px] sm:h-[26px] bg-[#333333] ml-1 align-middle animate-pulse" />
            </b>
          </h2>
        </div>

        <p className="mt-5 text-[15px] leading-[1.8] text-[#7D7789] max-w-xl">
          Architecting enterprise-grade Android ecosystems with{" "}
          <span className="text-[#333333] font-medium">Kotlin, Jetpack Compose, Clean/MVI &amp; Modular Architecture</span>
          , backed by{" "}
          <span className="text-[#333333] font-medium">Node.js, MongoDB, AWS &amp; Agentic AI workflows</span>.
        </p>

        {/* Key Architecture Metrics */}
        <div className="mt-8 grid grid-cols-3 gap-4 border-y border-black/[0.08] py-5 max-w-lg">
          <div>
            <p className="font-heading text-xl sm:text-2xl font-bold text-[#333333]">9+</p>
            <p className="text-[11px] sm:text-xs text-[#7D7789] uppercase tracking-wider mt-0.5">
              Years Engineering
            </p>
          </div>
          <div>
            <p className="font-heading text-xl sm:text-2xl font-bold text-[#333333]">~30%</p>
            <p className="text-[11px] sm:text-xs text-[#7D7789] uppercase tracking-wider mt-0.5">
              UI Responsiveness Lift
            </p>
          </div>
          <div>
            <p className="font-heading text-xl sm:text-2xl font-bold text-[#333333]">~20%</p>
            <p className="text-[11px] sm:text-xs text-[#7D7789] uppercase tracking-wider mt-0.5">
              Engagement via A/B
            </p>
          </div>
        </div>

        {/* Cavani primary & secondary CTAs */}
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onSelectSection("contact")}
            className="inline-flex items-center gap-2.5 bg-[#333333] text-white border-2 border-[#333333] px-8 py-3.5 text-sm font-heading font-medium hover:bg-transparent hover:text-[#333333] transition-all duration-300 cursor-pointer"
          >
            <span>Get in Touch</span>
            <IconArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onSelectSection("portfolio")}
            className="inline-flex items-center gap-2 bg-transparent text-[#333333] border-2 border-[#333333]/25 px-7 py-3.5 text-sm font-heading font-medium hover:border-[#333333] hover:bg-white transition-all duration-300 cursor-pointer"
          >
            <span>Architecture Work</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectSection("about")}
            className="text-sm font-heading font-medium text-[#7D7789] hover:text-[#333333] underline underline-offset-4 px-2 py-2 transition-colors cursor-pointer"
          >
            Full CV &amp; Timeline
          </button>
        </div>
      </div>
    </section>
  );
}
