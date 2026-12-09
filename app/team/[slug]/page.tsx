import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { TEAM_MEMBERS } from "@/data/siteData";

export function generateStaticParams() {
  return TEAM_MEMBERS.map((member) => ({
    slug: member.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = TEAM_MEMBERS.find((m) => m.slug === slug);
  return {
    title: member ? member.name : "Team Member",
  };
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = TEAM_MEMBERS.find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  const backHref =
    member.category === "board"
      ? "/about-rgspl/board-of-directors"
      : "/about-rgspl/experienced-team-members";
  const backLabel =
    member.category === "board"
      ? "Back to Board of Directors"
      : "Back to Experienced Team Members";

  return (
    <div className="w-full">
      <PageHero title={member.name} compact />

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-black/10 pb-8">
            {member.image ? (
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-2 border-[#d4a843]/50 shadow-md bg-white">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-[#0f172a] text-3xl font-bold text-[#f5d061] shadow-md">
                {member.initials}
              </div>
            )}
            <div className="space-y-2 text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0c343d]">
                {member.role}
              </h2>
              <p className="text-sm text-[#1c1c1c]/70">
                Rajasthan Global Securities Private Limited (RGSPL)
              </p>
            </div>
          </div>

          <div className="space-y-5 text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
            {member.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-4">
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 rounded bg-[#0c343d] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#072229] transition-colors"
            >
              ← {backLabel}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
