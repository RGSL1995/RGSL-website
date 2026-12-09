import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { TEAM_MEMBERS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Board of Directors",
};

export default function BoardOfDirectorsPage() {
  const directors = TEAM_MEMBERS.filter((m) => m.category === "board");

  return (
    <div className="w-full">
      <PageHero title="Board of Directors" />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {directors.map((director) => (
              <div
                key={director.slug}
                className="flex flex-col items-center text-center rounded-lg border border-black/10 bg-[#f9f9f9]/60 p-8 shadow-sm hover:shadow-md transition-shadow space-y-4"
              >
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#0c343d] text-2xl font-bold text-[#fff2cc] shadow-inner">
                  {director.initials}
                </div>
                <div className="space-y-1">
                  <Link
                    href={`/team/${director.slug}`}
                    className="text-xl font-bold text-[#0c343d] hover:underline font-serif"
                  >
                    {director.name}
                  </Link>
                  <h3 className="text-base font-medium text-[#1c1c1c]/75 font-sans">
                    {director.shortRole}
                  </h3>
                </div>
                <Link
                  href={`/team/${director.slug}`}
                  className="inline-flex items-center rounded bg-[#0c343d] px-4 py-2 text-sm font-medium text-white hover:bg-[#072229] transition-colors"
                >
                  Know More...
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
