import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Our Partners",
};

export default function PartnersPage() {
  return (
    <div className="w-full">
      <PageHero title="Our Partners" />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0c343d]">
            Our Partners: Driving Excellence in Financial Growth
          </h2>
          <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
            At Rajasthan Global Securities Private Limited (RGSPL), we believe
            that collaboration is the cornerstone of success in the financial
            industry. Our partnerships are integral to achieving RGSPL’s mission
            of delivering innovative financial solutions, upholding the highest
            standards of regulatory compliance, and promoting sustainable
            growth.
          </p>
          <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
            Together with our partners, we are shaping a future where financial
            services stand for trust, transparency, and value creation. By
            fostering collaboration and innovation, RGSPL continues to empower
            businesses and individuals to achieve excellence in the dynamic
            world of finance.
          </p>
        </div>
      </section>

      <section className="bg-[#f9f9f9] border-t border-black/10">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-4">
          <h3 className="text-2xl font-bold text-[#0c343d]">
            Lending Partners
          </h3>
          <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
            At Rajasthan Global Securities Limited (RGSPL), we believe in the
            power of collaboration to drive financial growth and offer
            comprehensive solutions to our clients. Our Joint Lending
            Partnerships are designed to enhance credit accessibility, manage
            risks effectively, and ensure seamless financing for businesses
            across industries.
          </p>
          <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
            RGSPL has established strategic alliances with leading financial
            institutions, banks, and other lending partners to jointly provide
            funding solutions for real estate developers, and other growing
            sectors. These partnerships enable us to leverage our expertise in
            risk assessment, investment strategies, and market knowledge while
            working alongside reputed financial entities.
          </p>
        </div>
      </section>

      <section className="bg-white border-t border-black/10">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
          <h3 className="text-2xl font-bold text-[#0c343d]">
            Our Joint Lending Approach Offers:
          </h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-black/10 bg-[#f9f9f9]/60 p-6 space-y-2">
              <h4 className="font-sans text-base font-bold text-[#0c343d]">
                Increased Lending Capacity
              </h4>
              <p className="text-sm text-[#1c1c1c]/80 leading-relaxed">
                Through shared resources, we extend large loans to clients as
                per their operational and growth needs.
              </p>
            </div>
            <div className="rounded-lg border border-black/10 bg-[#f9f9f9]/60 p-6 space-y-2">
              <h4 className="font-sans text-base font-bold text-[#0c343d]">
                Diversified Risk Management
              </h4>
              <p className="text-sm text-[#1c1c1c]/80 leading-relaxed">
                Joint lending of loans mitigate risks while ensuring efficient
                deployment of funds.
              </p>
            </div>
            <div className="rounded-lg border border-black/10 bg-[#f9f9f9]/60 p-6 space-y-2">
              <h4 className="font-sans text-base font-bold text-[#0c343d]">
                Customised Solutions
              </h4>
              <p className="text-sm text-[#1c1c1c]/80 leading-relaxed">
                Together with our partners, we design tailored financial
                products to meet the unique funding requirements of businesses.
              </p>
            </div>
            <div className="rounded-lg border border-black/10 bg-[#f9f9f9]/60 p-6 space-y-2">
              <h4 className="font-sans text-base font-bold text-[#0c343d]">
                Access to Innovative Products
              </h4>
              <p className="text-sm text-[#1c1c1c]/80 leading-relaxed">
                By pooling strengths, we ensure clients gain access to
                specialised financial solutions that fuel their success.
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-4 text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
            <p>
              RGSPL with its joint lending partners finance real estate projects,
              group housing, and plotted developments through secured lending
              structures such as escrow mechanisms, cash flow-based loans, and
              structured debt solutions. These partnerships strengthen our
              ability to support businesses at various stages of their
              lifecycle while maintaining prudent lending practices.
            </p>
            <p>
              At RGSPL, our Joint Lending Partnerships signify trust, synergy,
              and a shared vision to foster financial inclusion and success for
              businesses across the country.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
