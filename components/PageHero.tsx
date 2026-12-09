import React from "react";
import Link from "next/link";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  compact?: boolean;
}

export function PageHero({ title, subtitle, compact = false }: PageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#0f172a] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: "url('/images/hero-finance.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/95 via-[#0f172a]/85 to-slate-900/75" />

      <div
        className={`relative z-10 mx-auto flex max-w-6xl flex-col justify-center px-4 sm:px-6 lg:px-8 ${
          compact ? "py-10 sm:py-16" : "py-12 sm:py-20"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-widest text-slate-300 mb-3">
          <Link href="/home" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#f5d061]">{subtitle || title}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-white">
          {title}
        </h1>
        <div className="mt-4 h-1 w-16 rounded-full bg-[#d4a843]" />
      </div>
    </section>
  );
}
