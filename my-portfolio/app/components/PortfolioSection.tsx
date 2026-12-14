"use client";

import Image from "next/image";
import React, { useState } from "react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from "../data/portfolioData";
import { IconArrowRight, IconCheck } from "./Icons";
import Modal from "./Modal";
import SectionTitle from "./SectionTitle";

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>("All");
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-12 sm:py-16 px-6 sm:px-12 lg:px-16">
      <SectionTitle
        title="Architecture & Work"
        subtitle="Selected mobile systems, modular migrations, BLE/C++ bridges, and cloud-backed engineering case studies"
      />

      {/* Cavani Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-9">
        {PORTFOLIO_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs sm:text-sm font-heading font-medium transition-all cursor-pointer ${
                active
                  ? "bg-[#333333] text-white"
                  : "bg-white text-[#7D7789] border border-black/[0.08] hover:text-[#333333] hover:border-[#333333]/40"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 2-Column Case Study Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            onClick={() => setActiveProject(project)}
            className="group bg-white border border-black/[0.06] overflow-hidden cursor-pointer hover:border-[#333333]/40 transition-all duration-300 flex flex-col"
          >
            <div className="relative h-52 overflow-hidden bg-[#1e1e22]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 30vw"
                className="object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <span className="absolute top-4 left-4 px-3 py-1 bg-white text-[#333333] text-[11px] font-heading font-semibold uppercase tracking-wider">
                {project.category}
              </span>
              <span className="absolute bottom-4 left-4 right-4 text-xs text-white/85 font-heading tracking-wide">
                {project.clientContext} · {project.year}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-lg font-semibold text-[#333333] group-hover:underline leading-snug">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#7D7789] leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-black/[0.06] flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] px-2 py-0.5 bg-[#F6FBFF] text-[#333333] border border-black/[0.06]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-heading font-semibold text-[#333333] shrink-0 group-hover:translate-x-1 transition-transform">
                  Blueprint <IconArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Case Study Blueprint Modal */}
      <Modal
        isOpen={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
        title={activeProject?.title}
      >
        {activeProject && (
          <div className="space-y-6">
            <div className="relative h-52 sm:h-64 w-full overflow-hidden bg-[#1e1e22]">
              <Image
                src={activeProject.image}
                alt={activeProject.title}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="text-[11px] font-heading uppercase tracking-[0.2em] bg-white text-[#333333] px-2.5 py-1 font-semibold">
                  {activeProject.category}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold mt-3">
                  {activeProject.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 mt-1">
                  {activeProject.clientContext} · {activeProject.year}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-[#F6FBFF] border border-black/[0.06] p-4">
                <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-2">
                  Challenge
                </h4>
                <p className="text-sm text-[#7D7789] leading-relaxed">
                  {activeProject.problem}
                </p>
              </div>
              <div className="bg-[#F6FBFF] border border-black/[0.06] p-4">
                <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-2">
                  Architectural Solution
                </h4>
                <p className="text-sm text-[#7D7789] leading-relaxed">
                  {activeProject.architectureSolution}
                </p>
              </div>
            </div>

            {/* Layered Architecture Blueprint */}
            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-3">
                System Layer Breakdown
              </h4>
              <div className="space-y-2.5">
                {activeProject.layers.map((item, idx) => (
                  <div
                    key={item.layer}
                    className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border border-black/[0.08] p-3.5 bg-white"
                  >
                    <span className="font-heading text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-[#333333] text-white shrink-0">
                      0{idx + 1} · {item.layer}
                    </span>
                    <span className="text-sm text-[#7D7789]">{item.details}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-3">
                Measurable Impact
              </h4>
              <ul className="space-y-2">
                {activeProject.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-[#333333]">
                    <IconCheck className="w-4 h-4 mt-0.5 text-[#333333] shrink-0" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-black/[0.08]">
              <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-2.5">
                Technologies Applied
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-heading bg-[#F6FBFF] border border-black/[0.08] text-[#333333]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
