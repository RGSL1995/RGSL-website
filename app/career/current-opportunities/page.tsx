import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Current Opportunities",
};

const OPENINGS = [
  {
    title: "Relationship Manager – Lending Services",
    location: "Multiple Locations",
    experience: "2-5 years",
    description:
      "As a Relationship Manager, you will be responsible for managing client relationships, identifying new lending opportunities, and ensuring seamless loan processes. Your role will include client acquisition, portfolio management, and delivering exceptional customer service.",
    skills: "Client Relationship, Sales, Communication, Credit Analysis.",
    education: "Graduate/Postgraduate in Finance, Business, or related fields.",
  },
  {
    title: "Credit Analyst",
    location: "Head Office",
    experience: "3-7 years",
    description:
      "Join our Credit team and play a key role in assessing loan applications, analyzing financial statements, and ensuring compliance with lending guidelines. You will collaborate with the Risk team to support sound credit decisions.",
    skills:
      "Financial Analysis, Risk Assessment, Attention to Detail, Decision-Making.",
    education: "CA/MBA/PGDM in Finance or equivalent.",
  },
  {
    title: "Operations Executive",
    location: "Head Office",
    experience: "1-3 years",
    description:
      "As part of the Operations team, you will oversee day-to-day loan processing, document verification, and administrative support. Your role will focus on ensuring operational efficiency and a seamless client experience.",
    skills:
      "Process Management, Time Management, Documentation, Problem-Solving.",
    education:
      "Graduate in Commerce, Business Administration, or related fields.",
  },
  {
    title: "Human Resource Executive",
    location: "Head Office",
    experience: "2-4 years",
    description:
      "Play a key role in recruiting, onboarding, and supporting employees throughout their journey at RGSPL. You will also drive HR initiatives, employee engagement, and performance management programs.",
    skills: "Recruitment, HR Operations, Communication, People Management.",
    education: "MBA/PGDM in HR or equivalent.",
  },
];

export default function CurrentOpportunitiesPage() {
  return (
    <div className="w-full">
      <PageHero title="Current Opportunities" />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
            At RGSPL, we are always on the lookout for talented, driven, and
            passionate individuals who want to make a difference. If you&apos;re
            ready to challenge yourself, grow professionally, and be part of a
            dynamic and innovative team, explore our current openings below.
          </p>
        </div>
      </section>

      <section className="bg-[#f9f9f9] border-y border-black/10">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0c343d]">
            Open Positions
          </h2>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
          {OPENINGS.map((job) => (
            <div
              key={job.title}
              className="rounded-lg border border-black/10 bg-[#f9f9f9]/50 p-6 sm:p-8 space-y-3 shadow-sm"
            >
              <h3 className="text-xl font-bold text-[#0c343d]">{job.title}</h3>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium text-[#0c343d]">
                <span>Location: {job.location}</span>
                <span>Experience: {job.experience}</span>
              </div>
              <p className="text-[15px] text-[#1c1c1c]/85 leading-relaxed">
                <span className="font-semibold">Job Description :</span>{" "}
                {job.description}
              </p>
              <p className="text-[15px] text-[#1c1c1c]/85">
                <span className="font-semibold">Key Skills:</span> {job.skills}
              </p>
              <p className="text-[15px] text-[#1c1c1c]/85">
                <span className="font-semibold">Education:</span>{" "}
                {job.education}
              </p>
            </div>
          ))}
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
