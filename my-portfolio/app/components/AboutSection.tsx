"use client";

import React, { useState } from "react";
import {
  COMPETENCY_RINGS,
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  PROFILE,
  SKILL_BARS,
  SKILL_CATEGORIES,
} from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

export default function AboutSection() {
  const [expandedRoleIndex, setExpandedRoleIndex] = useState<number>(0);

  return (
    <section className="py-12 sm:py-16 px-6 sm:px-12 lg:px-16 space-y-16">
      {/* 1. Biography & Quick Info */}
      <div>
        <SectionTitle
          title="About Me"
          subtitle="Senior Android Engineer · Mobile Architect · Android Full-Stack"
        />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-7 space-y-4 text-[15px] leading-[1.85] text-[#7D7789]">
            {PROFILE.bioParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="xl:col-span-5 bg-white border border-black/[0.06] p-6">
            <ul className="space-y-3 text-sm">
              {PROFILE.quickInfo.map((info) => (
                <li
                  key={info.label}
                  className="flex items-start justify-between gap-4 border-b border-black/[0.05] pb-2.5 last:border-b-0 last:pb-0"
                >
                  <span className="font-heading font-semibold text-[#333333] shrink-0">
                    {info.label}:
                  </span>
                  <span className="text-[#7D7789] text-right break-all sm:break-normal">
                    {info.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 2. Engineering Depth: Progress Bars + Competency Rings */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
        <div>
          <SectionTitle title="Core Stack" />
          <div className="space-y-6">
            {SKILL_BARS.map((skill) => (
              <div key={skill.name}>
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <span className="font-heading text-sm font-semibold text-[#333333]">
                    {skill.name}
                  </span>
                  <span className="font-heading text-xs font-semibold text-[#333333] shrink-0">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full h-[4px] bg-black/[0.08] overflow-hidden">
                  <div
                    className="h-full bg-[#333333] transition-all duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs text-[#7D7789]">{skill.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionTitle title="Architecture Pillars" />
          <div className="grid grid-cols-2 gap-5">
            {COMPETENCY_RINGS.map((ring) => {
              const radius = 38;
              const circumference = 2 * Math.PI * radius;
              const offset = circumference - (ring.percentage / 100) * circumference;

              return (
                <div
                  key={ring.name}
                  className="bg-white border border-black/[0.06] p-5 flex flex-col items-center text-center"
                >
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                      <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke="rgba(0,0,0,0.08)"
                        strokeWidth="4"
                        fill="none"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke="#333333"
                        strokeWidth="4"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="butt"
                        fill="none"
                      />
                    </svg>
                    <span className="absolute font-heading text-base font-bold text-[#333333]">
                      {ring.percentage}%
                    </span>
                  </div>
                  <h3 className="font-heading text-sm font-semibold text-[#333333] mt-3">
                    {ring.name}
                  </h3>
                  <p className="text-xs text-[#7D7789] mt-1">{ring.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Full Technical Matrix from CV */}
      <div>
        <SectionTitle
          title="Technical Matrix"
          subtitle="Complete toolkit across mobile platforms, architecture, cloud backends, testing, and AI workflows"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {SKILL_CATEGORIES.map((group) => (
            <div
              key={group.category}
              className="bg-white border border-black/[0.06] p-5 hover:border-[#333333]/35 transition-colors"
            >
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#333333] mb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 text-xs bg-[#F6FBFF] text-[#333333] border border-black/[0.07]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. AI / LLM & Modern Engineering */}
      <div className="bg-white border border-black/[0.06] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="font-heading text-sm font-bold uppercase tracking-[0.22em] text-[#333333]">
            AI / LLM &amp; Modern Engineering
          </h3>
          <span className="text-xs font-heading uppercase tracking-wider px-3 py-1 bg-[#333333] text-white">
            Agentic Dev Workflows
          </span>
        </div>
        <ul className="space-y-2.5 text-sm text-[#7D7789] leading-relaxed">
          {PROFILE.aiModernEngineering.map((line, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#333333] shrink-0" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 5. Dual Timeline: Experience & Education + Certifications */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
        {/* Experience Timeline */}
        <div className="xl:col-span-7">
          <SectionTitle title="Experience" />
          <div className="relative pl-6 border-l border-black/15 space-y-8">
            {EXPERIENCE_TIMELINE.map((exp, idx) => {
              const isExpanded = expandedRoleIndex === idx;
              return (
                <div key={`${exp.company}-${exp.period}`} className="relative">
                  <span
                    className={`absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full border-2 border-[#333333] transition-colors ${
                      isExpanded ? "bg-[#333333]" : "bg-[#F6FBFF]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setExpandedRoleIndex(isExpanded ? -1 : idx)}
                    className="w-full text-left group cursor-pointer"
                  >
                    <span className="inline-block text-xs font-heading font-medium px-3 py-1 bg-black/[0.05] text-[#333333] mb-2">
                      {exp.period}
                    </span>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-heading text-base font-semibold text-[#333333] group-hover:underline">
                          {exp.company}
                        </h3>
                        <p className="text-sm font-medium text-[#7D7789]">{exp.role}</p>
                      </div>
                      <span className="text-xs font-heading text-[#7D7789] shrink-0 pt-1">
                        {isExpanded ? "− Less" : "+ Details"}
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="mt-3 space-y-3 bg-white border border-black/[0.06] p-4">
                      <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#7D7789]">
                        {exp.highlights.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#333333]/60 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] px-2 py-0.5 bg-[#F6FBFF] border border-black/[0.07] text-[#333333]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Education, Certifications & Additional Info */}
        <div className="xl:col-span-5 space-y-12">
          <div>
            <SectionTitle title="Education" />
            <div className="relative pl-6 border-l border-black/15 space-y-7">
              {EDUCATION_TIMELINE.map((edu) => (
                <div key={edu.degree} className="relative">
                  <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full border-2 border-[#333333] bg-[#F6FBFF]" />
                  <span className="inline-block text-xs font-heading font-medium px-3 py-1 bg-black/[0.05] text-[#333333] mb-2">
                    {edu.period}
                  </span>
                  <h3 className="font-heading text-sm sm:text-base font-semibold text-[#333333]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-[#7D7789] mt-1">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionTitle title="Certifications" />
            <div className="bg-white border border-black/[0.06] p-5 space-y-2.5">
              {PROFILE.certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-start gap-2.5 text-sm text-[#333333]"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#333333] shrink-0" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionTitle title="Global Readiness" />
            <div className="bg-white border border-black/[0.06] p-5 space-y-2.5">
              {PROFILE.additionalInfo.map((info) => (
                <div
                  key={info}
                  className="flex items-start gap-2.5 text-sm text-[#7D7789]"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#333333] shrink-0" />
                  <span>{info}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
