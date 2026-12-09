import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Join us",
};

const DIFFERENTIATORS = [
  {
    title: "1. Employee-Centric Work Culture",
    body: "At RGSPL, we believe our people are our greatest assets. Our open-door policy, collaborative teams, and strong leadership ensure every employee feels valued and heard. We promote a healthy work-life balance with flexible policies designed to support both personal and professional well-being.",
  },
  {
    title: "2. Growth and Learning Opportunities",
    body: "Your career development matters to us. We invest in regular training programs, skill-building workshops, and opportunities for career advancement. Whether you’re interested in finance, operations, risk management, or leadership roles, RGSPL equips you with the tools to succeed.",
  },
  {
    title: "3. A Culture of Innovation",
    body: "Innovation drives us. Join a dynamic team that thrives on cutting-edge financial solutions, technology-driven processes, and client-centric approaches. At RGSPL, we encourage new ideas, creative problem-solving, and continuous improvement.",
  },
  {
    title: "5. Diversity and Inclusion",
    body: "We are proud of our inclusive and diverse workforce. At RGSPL, everyone is welcome—regardless of background, gender, or experience. We foster an environment of equality, respect, and teamwork where every individual can shine.",
  },
];

const BENEFITS = [
  {
    label: "Professional Development:",
    text: "Workshops, mentoring, and certifications to help you grow.",
  },
  {
    label: "Work-Life Balance:",
    text: "Flexible work schedules and generous leave policy.",
  },
  {
    label: "Recognition Programs:",
    text: "We celebrate your achievements and milestones with rewards and appreciation.",
  },
  {
    label: "Employee Engagement:",
    text: "Team-building activities, annual events, and interactive programs to build camaraderie.",
  },
];

export default function JoinUsPage() {
  return (
    <div className="w-full">
      <PageHero title="Join us" />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0c343d]">
              Career Opportunities at RGSPL
            </h2>
            <h3 className="text-xl font-bold text-[#0c343d]">Why Join RGSL?</h3>
            <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
              At RGSPL, we don’t just offer jobs—we build careers. As a leading
              Non-Banking Financial Company (NBFC), we are committed to
              fostering a work environment that values growth, innovation, and
              work-life balance. Whether you&apos;re just starting your
              professional journey or looking to take your career to the next
              level, RGSL provides you with the perfect platform to thrive.
            </p>
          </div>

          <div className="space-y-5">
            <h3 className="text-xl sm:text-2xl font-bold text-[#0c343d]">
              What Sets Us Apart?
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {DIFFERENTIATORS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-black/10 bg-[#f9f9f9]/60 p-6 space-y-2"
                >
                  <p className="font-semibold text-[#0c343d]">{item.title}</p>
                  <p className="text-sm text-[#1c1c1c]/85 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#0c343d]">
              Employee Benefits
            </h2>
            <p className="text-[15.5px] text-[#1c1c1c]/85">
              When you join RGSPL, you become part of a family that cares. Here
              are some of the benefits we offer:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-[15.5px] text-[#1c1c1c]/85">
              {BENEFITS.map((b) => (
                <li key={b.label}>
                  <span className="font-semibold text-[#0c343d]">
                    {b.label}
                  </span>{" "}
                  {b.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 rounded-lg bg-[#0c343d] p-8 text-white">
            <h2 className="text-2xl font-bold text-[#fff2cc]">Join Our Team</h2>
            <p className="text-[15.5px] text-white/90 leading-relaxed">
              If you’re looking for a challenging, rewarding, and fulfilling
              career, RGSPL is the place for you. Our employee-friendly
              policies, innovative work environment, and focus on career growth
              make us the employer of choice in the NBFC sector.
            </p>
            <p className="text-[15.5px] text-white/90 leading-relaxed">
              Be a part of our journey to shape the future of finance while
              building a career you can be proud of.
            </p>
            <div className="pt-2">
              <Link
                href="/career/current-opportunities"
                className="inline-flex items-center rounded bg-[#fff2cc] px-5 py-2.5 text-sm font-semibold text-[#0c343d] hover:bg-[#ffe8a3] transition-colors"
              >
                Explore our current opportunities and grow with us! →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
