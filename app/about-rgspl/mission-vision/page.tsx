import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Mission & Vision",
};

export default function MissionVisionPage() {
  return (
    <div className="w-full">
      <PageHero title="Mission & Vision" />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
          {/* Our Mission */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0c343d]">
              Our Mission
            </h2>
            <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
              At Rajasthan Global Securities Private Limited (RGSPL), our
              mission is to empower businesses and individuals by providing
              innovative, reliable, and value-driven financial solutions. We are
              committed to delivering sustainable growth through strategic
              investments, efficient capital management, and customized lending
              solutions. Our focus remains on building enduring relationships,
              maintaining highest standards of integrity, and achieving
              consistent profitability while contributing to the economic
              progress of our clients and stakeholders.
            </p>
          </div>

          <hr className="border-black/10" />

          {/* Our Vision */}
          <div className="space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0c343d]">
              Our Vision
            </h3>
            <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
              Our vision is to be a leading and trusted Non-Banking Financial
              Company (NBFC) recognized for its excellence in financial
              services, innovation, and market-neutral strategies. We aspire
              to:
            </p>
            <ul className="list-disc pl-6 space-y-2.5 text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
              <li>
                Drive economic growth by facilitating access to capital for
                businesses and enterprises.
              </li>
              <li>
                Lead the industry through innovative financial products and
                agile decision-making.
              </li>
              <li>
                Maintain financial strength and stability while creating
                long-term value for stakeholders.
              </li>
              <li>
                Foster a culture of professionalism, integrity, and
                client-centricity in all our operations.
              </li>
              <li>
                Continuously evolve as a resilient, technology-driven financial
                services provider capable of navigating dynamic market
                environments.
              </li>
            </ul>
            <p className="text-[15.5px] font-medium text-[#0c343d] pt-2">
              RGSPL envisions becoming the preferred financial partner,
              delivering trust, growth, and exceptional results.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
