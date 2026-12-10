import React from "react";
import Link from "next/link";
import Image from "next/image";

const KEY_METRICS = [
  {
    value: "29+ Years",
    label: "Institutional Legacy",
    sub: "Incorporated Sept 1995",
  },
  {
    value: "₹2,817.28 Cr",
    label: "Total Asset Base",
    sub: "As of December 31, 2024",
  },
  {
    value: "₹2,527.48 Cr",
    label: "Net Worth",
    sub: "Zero Net Leverage",
  },
  {
    value: "ACQUITE A-",
    label: "Long-Term Rating",
    sub: "Acquite Ratings & Research",
  },
];

export function HomePageContent() {
  return (
    <div className="w-full">
      {/* Executive Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#0f172a] text-white">
        <Image
          src="/images/hero-finance.jpg"
          alt="Rajasthan Global Securities Pvt. Ltd."
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1120]/90 via-[#0f172a]/75 to-slate-900/45" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-22 lg:px-8 lg:py-28">
          <div className="max-w-3xl space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a843]/50 bg-[#0f172a]/70 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider sm:tracking-widest text-[#f5d061] backdrop-blur-sm">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4a843]" />
              <span>RBI-Registered Middle Layer NBFC (ND-SI-NBFC)</span>
            </div>

            <h1 className="text-[28px] sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white">
              Rajasthan Global Securities Pvt. Ltd.
            </h1>

            <p className="text-[15px] sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              RGSPL Group is a RBI-registered NBFC, has a legacy of 29 years in
              providing sustainable lending financial solutions as a Non-Deposit
              Taking Systemically Important NBFC (ND-SI-NBFC).
            </p>

            <p className="text-[11px] sm:text-sm font-semibold tracking-[0.12em] sm:tracking-[0.2em] uppercase text-[#f5d061]">
              Investments &nbsp;|&nbsp; Trading &nbsp;|&nbsp; IPOs &nbsp;|&nbsp;
              Special Situations
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <Link
                href="/products/loan-services"
                className="inline-flex items-center justify-center gap-2 rounded bg-[#d4a843] px-6 py-3 text-sm font-semibold text-[#0f172a] shadow-md hover:bg-[#e2b853] transition-colors"
              >
                <span>Explore Loan Services</span>
                <span>→</span>
              </Link>
              <Link
                href="/about-rgspl/company-profile"
                className="inline-flex items-center justify-center gap-2 rounded border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <span>Company Profile</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Financial Highlights Strip */}
      <section className="bg-white border-b border-slate-200 shadow-sm">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-200">
            {KEY_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`pb-4 sm:pb-0 border-b sm:border-b-0 border-slate-100 last:border-b-0 last:pb-0 ${
                  idx > 0 ? "lg:pl-8" : ""
                }`}
              >
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#0f172a]">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {metric.label}
                </p>
                <p className="text-xs text-slate-500">{metric.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 items-center">
            <div className="md:col-span-5">
              <div className="relative">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-lg border border-slate-200">
                  <Image
                    src="/images/about-corporate.jpg"
                    alt="Rajasthan Global Securities Pvt. Ltd. Corporate Office"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 hidden sm:block rounded-lg bg-[#0f172a] px-5 py-3 text-white shadow-lg border border-[#d4a843]/40">
                  <p className="font-serif text-xl font-bold text-[#f5d061]">
                    Since 1995
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-slate-300">
                    Net Debt Free NBFC
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-[#b8860b]">
                  About RGSPL
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a] leading-snug">
                  Rajasthan Global Securities Pvt. Ltd. (RGSPL)
                </h2>
                <div className="h-1 w-14 rounded-full bg-[#d4a843]" />
              </div>

              <p className="text-[15.5px] text-slate-600 leading-relaxed">
                Welcome to Rajasthan Global Securities Pvt. Ltd. (RGSPL), a
                leading Non-Banking Financial Company (NBFC) incorporated in
                September 1995. RGSPL is a Middle Layer (ND-SI-NBFC) has been at
                the forefront of financial intermediation for over 29 years,
                consistently delivering growth, stability, and trust in the
                dynamic financial services landscape.
              </p>
              <p className="text-[15.5px] text-slate-600 leading-relaxed">
                At RGSPL, we specialise in identifying and executing investments
                with diversified strategies, loans to real estate developers,
                manage surplus treasury with precision, and offer customised
                financial solutions.
              </p>
              <div className="pt-2">
                <Link
                  href="/about-rgspl/about-us"
                  className="inline-flex items-center gap-2 rounded bg-[#0f172a] px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
                >
                  <span>Know more...</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products & Services */}
      <section className="bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center space-y-3 mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#b8860b]">
              Tailored Lending Solutions
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">
              RGSPL Products &amp; Services
            </h3>
            <div className="mx-auto h-1 w-14 rounded-full bg-[#d4a843]" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* For Developers */}
            <div className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all duration-200">
              <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                <Image
                  src="/images/real-estate-finance.jpg"
                  alt="For Developers"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 rounded bg-[#0f172a]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#f5d061]">
                  Real Estate
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 space-y-3">
                <h3 className="text-xl font-bold text-[#0f172a]">
                  For Developers
                </h3>
                <p className="flex-1 text-sm text-slate-600 leading-relaxed">
                  A unique product designed for real estate developers for group
                  housing/plotted projects against the project developed...
                </p>
                <div className="pt-3 border-t border-slate-100">
                  <Link
                    href="/products/loan-services"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f172a] group-hover:text-[#b8860b] transition-colors"
                  >
                    <span>Read More</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Loan to Corporate */}
            <div className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all duration-200">
              <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                <Image
                  src="/images/about-corporate.jpg"
                  alt="Loan to Corporate"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 rounded bg-[#0f172a]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#f5d061]">
                  Corporate Credit
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 space-y-3">
                <h3 className="text-xl font-bold text-[#0f172a]">
                  Loan to Corporate
                </h3>
                <p className="flex-1 text-sm text-slate-600 leading-relaxed">
                  A product designed for non-real estate corporates to meet their
                  working capital requirements on the basis of sound
                  collateral...
                </p>
                <div className="pt-3 border-t border-slate-100">
                  <Link
                    href="/products/loan-services"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f172a] group-hover:text-[#b8860b] transition-colors"
                  >
                    <span>Read More</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Loan to Small Builders */}
            <div className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all duration-200">
              <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                <Image
                  src="/images/hero-finance.jpg"
                  alt="Loan to Small Builders"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 rounded bg-[#0f172a]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#f5d061]">
                  Plotted Projects
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 space-y-3">
                <h3 className="text-xl font-bold text-[#0f172a]">
                  Loan to Small Builders
                </h3>
                <p className="flex-1 text-sm text-slate-600 leading-relaxed">
                  A product designed for small real estate developers for doing
                  construction on single plotted projects...
                </p>
                <div className="pt-3 border-t border-slate-100">
                  <Link
                    href="/products/loan-services"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f172a] group-hover:text-[#b8860b] transition-colors"
                  >
                    <span>Read More</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="bg-[#0f172a] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Company Mission */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#d4a843] text-[#0f172a]">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#f5d061]">
                Company Mission
              </h3>
              <p className="text-[15px] text-slate-300 leading-relaxed">
                RGSPL mission is to empower businesses and individuals by
                providing innovative, reliable, and value-driven financial
                solutions. We are committed to delivering sustainable growth...
              </p>
              <div className="pt-1">
                <Link
                  href="/about-rgspl/mission-vision"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f5d061] hover:underline"
                >
                  <span>Read More</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Company Vision */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#d4a843] text-[#0f172a]">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#f5d061]">
                Company Vision
              </h3>
              <p className="text-[15px] text-slate-300 leading-relaxed">
                RGSPL vision is to be a leading and trusted Non-Banking
                Financial Company (NBFC) recognized for its excellence in
                financial services, innovation, and market-neutral strategies...
              </p>
              <div className="pt-1">
                <Link
                  href="/about-rgspl/mission-vision"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f5d061] hover:underline"
                >
                  <span>Read More</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars Section */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 text-center">
            <div className="rounded-xl border border-slate-200 p-8 space-y-3 bg-slate-50/70 hover:border-slate-300 transition-colors">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0f172a] text-[#f5d061]">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-[#0f172a]">
                Visionary Leadership
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Guided by MD &amp; CEO Lalit Dua with 31+ years of industry
                experience and an expert equity research team.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-8 space-y-3 bg-slate-50/70 hover:border-slate-300 transition-colors">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0f172a] text-[#f5d061]">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-[#0f172a]">
                Legacy of Excellence
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                A 29-year journey of delivering sustainable financial solutions
                as a trusted NBFC.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-8 space-y-3 bg-slate-50/70 hover:border-slate-300 transition-colors">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0f172a] text-[#f5d061]">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-[#0f172a]">
                Diversified Expertise
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Specializing in long-term investments, special situations, and
                advanced arbitrage strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate & Regulatory Information */}
      <section className="bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-6">
            <div className="space-y-2 border-b border-slate-200 pb-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#b8860b]">
                Corporate &amp; Regulatory Information
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0f172a]">
                RAJASTHAN GLOBAL SECURITIES PRIVATE LIMITED
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 text-sm text-slate-700 leading-relaxed">
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-[#0f172a]">
                    Registered Office
                  </p>
                  <p>
                    208 &amp; 210, Jain Bhawan, 18/12, W.E.A., Karol Bagh, New
                    Delhi – 110005, India.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#0f172a]">
                    Corporate Office
                  </p>
                  <p>
                    Unit No. 27-01 &amp; 27-02, Silver Tower, Wave One, Sector
                    18, Noida – 201301, Uttar Pradesh, India.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p>
                  <span className="font-semibold text-[#0f172a]">
                    Corporate Identity Number (CIN):
                  </span>{" "}
                  U64990DL1995PTC072778
                </p>
                <p>
                  <span className="font-semibold text-[#0f172a]">
                    Telephone:
                  </span>{" "}
                  <a
                    href="tel:+919810278244"
                    className="text-[#0f172a] underline hover:text-[#b8860b]"
                  >
                    +91 9810 27 8244
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-[#0f172a]">Email:</span>{" "}
                  <a
                    href="mailto:admin@rgslgroup.com"
                    className="text-[#0f172a] underline hover:text-[#b8860b]"
                  >
                    admin@rgslgroup.com
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-[#0f172a]">
                    Contact Person for Queries and Grievances:
                  </span>{" "}
                  Mr. Sanjay Kumar
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
