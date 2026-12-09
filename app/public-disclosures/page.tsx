import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Public Disclosures",
};

const DISCLOSURES = [
  {
    label: "Interest Rates and Service Charges",
    href: "https://drive.google.com/file/d/1MlcW7h1e7DZKgQasw93TztP-zL9LTVoq/view?usp=drive_link",
  },
  {
    label: "Liquidity Risk Position as on September 30th, 2026",
    href: "https://drive.google.com/file/d/1GrhERDWGPZNAlvbSAqYfW-Bef1GpzIgV/view?usp=drive_link",
  },
  {
    label: "Liquidity Position as on 31 March 2026",
    href: "https://drive.google.com/file/d/1D9jaahFN0bXGPYvjjTB13hYksCFgX3IP/view?usp=drive_link",
  },
  {
    label: "Liquidity Risk Position as on 31st December 2025",
    href: "https://drive.google.com/file/d/1jkginQ9kWaSqyvkfcawvD2QDWDE7QpQ-/view?usp=drive_link",
  },
  {
    label: "Liquidity Risk Position as on September 30, 2025",
    href: "https://drive.google.com/file/d/1078bqXFAx_t8n1Pbc44lTVZ78km3pExz/view?usp=drive_link",
  },
  {
    label: "Liquidity Risk Position as on June 30, 2025",
    href: "https://drive.google.com/file/d/1YJqyNz-U4UNJzHKVruWiUzssPQM6xHKa/view?usp=drive_link",
  },
  {
    label: "Liquidity Risk Position as on March 31, 2025",
    href: "https://drive.google.com/file/d/1cBF3JuLmQLdWwyKUj2WnX69QhHyyv_jA/view?usp=drive_link",
  },
];

export default function PublicDisclosuresPage() {
  return (
    <div className="w-full">
      <PageHero title="Public Disclosures" subtitle="Regulatory Filings" />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-4">
          <div className="divide-y divide-black/10 rounded-xl border border-black/10 bg-[#f9f9f9]/60 shadow-sm overflow-hidden">
            {DISCLOSURES.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 py-4 text-[15px] sm:text-[15.5px] font-medium text-[#0c343d] hover:bg-white transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <svg
                    className="h-5 w-5 mt-0.5 sm:mt-0 shrink-0 text-[#d4a843]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{item.label}</span>
                </div>
                <span className="self-start sm:self-auto ml-8 sm:ml-0 shrink-0 rounded bg-[#0c343d]/10 px-3 py-1 text-xs font-semibold text-[#0c343d]">
                  View PDF ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
