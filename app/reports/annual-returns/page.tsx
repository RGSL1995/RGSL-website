import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Annual Returns",
};

export default function AnnualReturnsPage() {
  return (
    <div className="w-full">
      <PageHero title="Annual Returns" />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-black/10 bg-[#f9f9f9]/60 p-6 sm:p-8 shadow-sm">
            <a
              href="https://drive.google.com/file/d/1XdZ-S8P50YjGdspMqmjECLPY4L7zTPmO/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 text-base sm:text-lg font-medium text-[#0c343d] hover:underline"
            >
              <span>Annual Return for the Financial Year 2024-25</span>
              <span className="self-start sm:self-auto inline-flex shrink-0 items-center rounded bg-[#0c343d] px-3.5 py-1.5 text-xs font-semibold text-white">
                View Document ↗
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
