import React from "react";
import { PROFILE, SectionId } from "../data/portfolioData";
import { IconGlobe, IconMail, IconPhone } from "./Icons";

interface FooterProps {
  onSelectSection: (section: SectionId) => void;
}

export default function Footer({ onSelectSection }: FooterProps) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 h-[56px] lg:h-[70px] bg-white border-t border-black/[0.06] lg:border-t-0 flex items-center justify-between px-5 sm:px-8 lg:px-[70px] text-[#333333]">
      <div className="text-xs sm:text-[14px] text-[#7D7789] truncate pr-3">
        Copyright &copy; 2026{" "}
        <span className="font-medium text-[#333333]">Maekeshnathan S. K.</span>
        <span className="hidden md:inline"> · Mobile Architecture &amp; Android Engineering</span>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label="Send email"
          title={PROFILE.email}
          className="text-[#333333] hover:text-[#7D7789] transition-colors"
        >
          <IconMail className="w-4 h-4" />
        </a>
        <a
          href={`tel:${PROFILE.phone}`}
          aria-label="Call phone"
          title={PROFILE.phone}
          className="text-[#333333] hover:text-[#7D7789] transition-colors"
        >
          <IconPhone className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={() => onSelectSection("contact")}
          aria-label="Global availability and contact"
          title={`${PROFILE.location} · ${PROFILE.visaStatus}`}
          className="text-[#333333] hover:text-[#7D7789] transition-colors cursor-pointer"
        >
          <IconGlobe className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
