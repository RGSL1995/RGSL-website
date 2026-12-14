import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Current Opportunities",
};

export default function CurrentOpportunitiesPage() {
  return (
    <div className="w-full">
      <PageHero title="Current Opportunities" />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
          <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
            At RGSPL, we are always on the lookout for talented, driven, and
            passionate individuals who want to make a difference. If you&apos;re
            ready to challenge yourself, grow professionally, and be part of a
            dynamic and innovative team, we welcome your interest.
          </p>

          <div className="rounded-lg border border-black/10 bg-[#f9f9f9] p-6 sm:p-8 space-y-2">
            <p className="text-base font-semibold text-[#0f172a]">
              No Open Positions Currently
            </p>
            <p className="text-[15px] text-[#1c1c1c]/80 leading-relaxed">
              There are no active job openings at the moment. You may share your
              resume with us at{" "}
              <a
                href="mailto:admin@rgslgroup.com"
                className="font-medium text-[#0f172a] underline"
              >
                admin@rgslgroup.com
              </a>{" "}
              for future opportunities.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f9f9f9] border-t border-black/10">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-lg bg-white p-7 border border-black/10 space-y-3">
            <h3 className="text-xl font-bold text-[#0c343d]">
              Why Work with Us?
            </h3>
            <ul className="space-y-2 text-[15px] text-[#1c1c1c]/85">
              <li>
                <span className="font-semibold text-[#0c343d]">
                  Growth Opportunities:
                </span>{" "}
                Structured career path and learning programs.
              </li>
              <li>
                <span className="font-semibold text-[#0c343d]">
                  Employee-Centric Culture:
                </span>{" "}
                Flexible work policies and supportive leadership.
              </li>
              <li>
                <span className="font-semibold text-[#0c343d]">
                  Dynamic Work Environment:
                </span>{" "}
                Be part of an innovative and technology-driven team.
              </li>
              <li>
                <span className="font-semibold text-[#0c343d]">
                  Competitive Compensation:
                </span>{" "}
                Industry-leading salary and benefits.
              </li>
            </ul>
          </div>

          <div className="rounded-lg bg-white p-7 border border-black/10 space-y-3">
            <h3 className="text-xl font-bold text-[#0c343d]">
              Build Your Future With Us
            </h3>
            <p className="text-[15px] text-[#1c1c1c]/85 leading-relaxed">
              At RGSPL, we don’t just focus on numbers—we focus on people. Here,
              you’ll be surrounded by talented professionals, guided by inspiring
              leaders, and supported with the tools you need to succeed.
            </p>
            <p className="text-sm font-semibold text-[#0c343d]">
              Join us to experience:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-[15px] text-[#1c1c1c]/85">
              <li>A workplace that values your growth and well-being</li>
              <li>A platform to challenge yourself and make an impact</li>
              <li>
                A culture where your voice is heard, and your contributions are
                celebrated
              </li>
            </ul>
            <p className="text-[15px] text-[#1c1c1c]/85 pt-1">
              We are on a mission to redefine the future of financial services,
              and we invite you to be a part of this exciting journey.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
