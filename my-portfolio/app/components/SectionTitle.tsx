import React from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-5">
        <h2 className="font-heading text-[16px] sm:text-[17px] font-bold uppercase tracking-[0.35em] text-[#333333] shrink-0">
          {title}
        </h2>
        <span className="h-[1px] flex-1 bg-[#7D7789]/35" />
      </div>
      {subtitle && (
        <p className="mt-2.5 text-sm text-[#7D7789]">{subtitle}</p>
      )}
    </div>
  );
}
