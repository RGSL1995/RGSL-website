import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { TEAM_MEMBERS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Experienced Team Members",
};

export default function ExperiencedTeamMembersPage() {
  const members = TEAM_MEMBERS.filter((m) => m.category === "team");

  return (
    <div className="w-full">
      <PageHero title="Experienced Team Members" />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {members.map((member) => (
              <div
                key={member.slug}
                className="flex flex-col items-center text-center rounded-lg border border-black/10 bg-[#f9f9f9]/60 p-8 shadow-sm hover:shadow-md transition-shadow space-y-4"
              >
                {member.image ? (
                  <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-[#d4a843]/50 shadow-sm bg-white">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#0f172a] text-xl font-bold text-[#f5d061] shadow-inner">
                    {member.initials}
                  </div>
                )}
                <div className="space-y-1.5 flex-1">
                  <h3 className="text-xl font-bold text-[#0c343d]">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-[#1c1c1c]/75">
                    {member.shortRole}
                  </p>
                </div>
                <Link
                  href={`/team/${member.slug}`}
                  className="inline-flex items-center rounded bg-[#0c343d] px-4 py-2 text-sm font-medium text-white hover:bg-[#072229] transition-colors"
                >
                  Read More...
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
