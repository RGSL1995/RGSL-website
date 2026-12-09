import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Loan Services",
};

const USPs = [
  "Faster Turnaround Time (TAT)",
  "Easy repayment options",
  "Provision of moratorium",
  "Excellent after sales services",
  "Disbursals in multiple tranches",
  "Cash flow & Project Receivables based Lending",
];

export default function LoanServicesPage() {
  return (
    <div className="w-full">
      <PageHero title="Loan Services" subtitle="Products & Lending" />

      {/* Structured Finance For Real Estate Developers */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 items-center">
            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-lg border border-black/10">
                <Image
                  src="/images/real-estate-finance.jpg"
                  alt="Structured Finance For Real Estate Developers"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-7 space-y-4">
              <span className="inline-block rounded bg-[#0c343d]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0c343d]">
                Flagship Lending Product
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0c343d]">
                Structured Finance For Real Estate Developers
              </h2>
              <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
                A unique product designed for real estate developers for group
                housing/plotted projects against the project developed/to be
                developed by them. We offer requisite funds for the proposed or
                ongoing projects considering the current stage and life cycle of
                the projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Loan to Corporate & Loan to Small Builders */}
      <section className="bg-[#f9f9f9] border-t border-black/10">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/about-corporate.jpg"
                  alt="Loan to Corporate"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-7 space-y-3">
                <h2 className="text-2xl font-bold text-[#0c343d]">
                  Loan to Corporate
                </h2>
                <p className="text-[15px] text-[#1c1c1c]/85 leading-relaxed">
                  A product designed for non-real estate corporates to meet their
                  working capital requirements on the basis of sound collateral.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/hero-finance.jpg"
                  alt="Loan to Small Builders"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-7 space-y-3">
                <h2 className="text-2xl font-bold text-[#0c343d]">
                  Loan to Small Builders
                </h2>
                <p className="text-[15px] text-[#1c1c1c]/85 leading-relaxed">
                  A product designed for real estate developers for doing
                  construction on single plotted projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our USP */}
      <section className="bg-white border-t border-black/10">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 items-center">
            <div className="md:col-span-7 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-widest text-[#d4a843]">
                  Why Partner With RGSPL
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0c343d]">
                  Our USP
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {USPs.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-lg border border-black/10 bg-[#f9f9f9]/70 p-4 text-[14.5px] font-medium text-[#1c1c1c]"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0c343d] text-xs font-bold text-[#fff2cc]">
                      ✓
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-lg border border-black/10">
                <Image
                  src="/images/real-estate-finance.jpg"
                  alt="RGSPL Lending USP"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Lending Inquiry CTA */}
          <div className="mt-14 rounded-xl bg-[#0c343d] p-8 sm:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-[#fff2cc]">
                Discuss Your Project Financing Requirements
              </h3>
              <p className="text-sm sm:text-base text-white/85 max-w-2xl">
                Connect with our structured lending team for customized debt
                solutions tailored to your project lifecycle.
              </p>
            </div>
            <Link
              href="/about-rgspl/contact-with-us"
              className="shrink-0 rounded bg-[#d4a843] px-6 py-3 text-sm font-semibold text-[#072229] hover:bg-[#e2b853] transition-colors"
            >
              Contact Lending Team →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
