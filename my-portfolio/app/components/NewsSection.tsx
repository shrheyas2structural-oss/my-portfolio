"use client";

import Image from "next/image";
import React, { useState } from "react";
import { INSIGHTS_ARTICLES, InsightArticle } from "../data/portfolioData";
import { IconArrowRight, IconCheck } from "./Icons";
import Modal from "./Modal";
import SectionTitle from "./SectionTitle";

export default function NewsSection() {
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);

  return (
    <section className="py-12 sm:py-16 px-6 sm:px-12 lg:px-16">
      <SectionTitle
        title="Architecture Notes"
        subtitle="Engineering insights on modular Android scaling, Jetpack Security, experimentation, and agentic AI workflows"
      />

      <div className="space-y-6">
        {INSIGHTS_ARTICLES.map((article, index) => (
          <article
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="group bg-white border border-black/[0.06] p-5 sm:p-6 cursor-pointer hover:border-[#333333]/40 transition-all flex flex-col sm:flex-row gap-6 items-start sm:items-center"
          >
            <div className="relative w-full sm:w-44 h-36 sm:h-28 shrink-0 overflow-hidden bg-[#1e1e22]">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 640px) 100vw, 176px"
                className="object-cover grayscale group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-2.5 left-2.5 bg-white text-[#333333] text-[10px] font-heading font-bold px-2 py-0.5 uppercase tracking-wider">
                0{index + 1}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#7D7789] font-heading mb-2">
                <span className="text-[#333333] font-semibold uppercase tracking-wider">
                  {article.category}
                </span>
                <span>·</span>
                <span>{article.date}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>

              <h3 className="font-heading text-base sm:text-lg font-semibold text-[#333333] group-hover:underline leading-snug">
                {article.title}
              </h3>

              <p className="mt-2 text-sm text-[#7D7789] leading-relaxed line-clamp-2">
                {article.excerpt}
              </p>

              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-[#333333] group-hover:translate-x-1 transition-transform">
                Read Note <IconArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      <Modal
        isOpen={Boolean(selectedArticle)}
        onClose={() => setSelectedArticle(null)}
        title={selectedArticle?.title}
      >
        {selectedArticle && (
          <div className="space-y-6">
            <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-[#1e1e22]">
              <Image
                src={selectedArticle.image}
                alt={selectedArticle.title}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover grayscale"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#7D7789] font-heading uppercase tracking-wider">
                <span className="px-2.5 py-1 bg-[#333333] text-white font-semibold">
                  {selectedArticle.category}
                </span>
                <span>{selectedArticle.date}</span>
                <span>·</span>
                <span>{selectedArticle.readTime}</span>
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#333333] mt-3 leading-snug">
                {selectedArticle.title}
              </h3>
            </div>

            <div className="space-y-4 text-[15px] leading-[1.85] text-[#7D7789]">
              {selectedArticle.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="bg-[#F6FBFF] border border-black/[0.08] p-5">
              <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-3">
                Architectural Takeaways
              </h4>
              <ul className="space-y-2">
                {selectedArticle.keyTakeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#333333]">
                    <IconCheck className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
