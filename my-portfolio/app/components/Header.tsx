"use client";

import React from "react";
import { NAV_ITEMS, PROFILE, SectionId } from "../data/portfolioData";
import { IconClose, IconMail, IconMenu, IconPhone } from "./Icons";

interface HeaderProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export default function Header({
  activeSection,
  onSelectSection,
  mobileMenuOpen,
  onToggleMobileMenu,
}: HeaderProps) {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 h-[62px] lg:h-[70px] bg-white border-b border-black/[0.06] lg:border-b-0 flex items-center justify-between px-5 sm:px-8 lg:px-[70px]">
        <button
          type="button"
          onClick={() => onSelectSection("home")}
          className="text-left group cursor-pointer focus:outline-none"
        >
          <span className="font-heading text-lg sm:text-xl font-extrabold tracking-[0.22em] text-[#333333] uppercase">
            {PROFILE.brandShort}
          </span>
          <span className="hidden sm:inline-block ml-3 text-[11px] font-medium tracking-[0.14em] uppercase text-[#7D7789] border-l border-black/15 pl-3">
            Mobile Architect
          </span>
        </button>

        {/* Desktop Nav - Cavani style */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSection(item.id)}
                    className={`px-4 py-2 text-[14px] font-medium font-heading transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#333333] text-white"
                        : "text-[#333333] hover:bg-[#F6FBFF] hover:text-[#333333]"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden w-10 h-10 flex items-center justify-center text-[#333333] border border-black/10 hover:bg-[#F6FBFF] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <IconClose className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Slide-out Drawer */}
      <div
        className={`fixed inset-0 z-30 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/50"
          onClick={onToggleMobileMenu}
        />
        <aside
          className={`absolute top-[62px] right-0 bottom-0 w-72 max-w-[82vw] bg-white shadow-2xl p-7 flex flex-col justify-between transition-transform duration-300 ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="pb-5 mb-5 border-b border-black/10">
              <p className="font-heading text-sm font-bold tracking-[0.12em] uppercase text-[#333333]">
                {PROFILE.firstName}
              </p>
              <p className="text-xs text-[#7D7789] mt-1">
                {PROFILE.tagline}
              </p>
            </div>
            <ul className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectSection(item.id);
                        onToggleMobileMenu();
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm font-heading font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#333333] text-white"
                          : "text-[#333333] hover:bg-[#F6FBFF]"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pt-5 border-t border-black/10 space-y-2.5 text-xs text-[#7D7789]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-2 hover:text-[#333333] transition-colors"
            >
              <IconMail className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{PROFILE.email}</span>
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              className="flex items-center gap-2 hover:text-[#333333] transition-colors"
            >
              <IconPhone className="w-3.5 h-3.5 shrink-0" />
              <span>{PROFILE.phone}</span>
            </a>
            <p className="pt-1 text-[11px] text-[#7D7789]/80">
              {PROFILE.visaStatus}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
