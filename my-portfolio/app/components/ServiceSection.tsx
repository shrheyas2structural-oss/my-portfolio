"use client";

import React, { useState } from "react";
import { SERVICES_LIST, ServiceItem } from "../data/portfolioData";
import {
  IconAI,
  IconAndroid,
  IconArchitecture,
  IconArrowRight,
  IconCheck,
  IconCloud,
  IconCrossPlatform,
  IconSecurity,
} from "./Icons";
import Modal from "./Modal";
import SectionTitle from "./SectionTitle";

function ServiceIcon({ type }: { type: ServiceItem["icon"] }) {
  switch (type) {
    case "architecture":
      return <IconArchitecture className="w-8 h-8" />;
    case "android":
      return <IconAndroid className="w-8 h-8" />;
    case "cross":
      return <IconCrossPlatform className="w-8 h-8" />;
    case "cloud":
      return <IconCloud className="w-8 h-8" />;
    case "security":
      return <IconSecurity className="w-8 h-8" />;
    case "ai":
      return <IconAI className="w-8 h-8" />;
  }
}

export default function ServiceSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section className="py-12 sm:py-16 px-6 sm:px-12 lg:px-16">
      <SectionTitle
        title="Services"
        subtitle="Mobile architecture leadership, native Android engineering, cloud integration, and AI-accelerated delivery"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES_LIST.map((service) => (
          <div
            key={service.number}
            onClick={() => setSelectedService(service)}
            className="group bg-white border border-black/[0.06] p-7 sm:p-8 cursor-pointer hover:border-[#333333] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[#333333] group-hover:scale-105 transition-transform">
                  <ServiceIcon type={service.icon} />
                </span>
                <span className="font-heading text-2xl font-bold text-black/10 group-hover:text-[#333333]/25 transition-colors">
                  {service.number}
                </span>
              </div>

              <h3 className="font-heading text-lg font-semibold text-[#333333]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#7D7789]">
                {service.shortDescription}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-black/[0.06] flex items-center justify-between">
              <span className="text-xs text-[#7D7789] font-heading">
                {service.technologies.slice(0, 2).join(" · ")}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-[#333333] group-hover:translate-x-1 transition-transform">
                Read More <IconArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Cavani Service Detail Modal */}
      <Modal
        isOpen={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title}
      >
        {selectedService && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 pb-5 border-b border-black/10">
              <div className="w-14 h-14 bg-[#F6FBFF] border border-black/[0.08] flex items-center justify-center text-[#333333] shrink-0">
                <ServiceIcon type={selectedService.icon} />
              </div>
              <div>
                <span className="text-xs font-heading uppercase tracking-[0.2em] text-[#7D7789]">
                  Capability {selectedService.number}
                </span>
                <h3 className="font-heading text-2xl font-bold text-[#333333] mt-0.5">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <p className="text-[15px] leading-[1.85] text-[#7D7789]">
              {selectedService.fullDescription}
            </p>

            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-3">
                Key Deliverables
              </h4>
              <ul className="space-y-2.5">
                {selectedService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#333333]">
                    <IconCheck className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-black/10">
              <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-2.5">
                Core Technologies &amp; Standards
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedService.technologies.map((tech) => (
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
