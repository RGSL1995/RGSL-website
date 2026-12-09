import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutUsPage() {
  return (
    <div className="w-full">
      <PageHero title="About Us" />

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0c343d]">
            Rajasthan Global Securities Pvt. Ltd. (Systemically Important-Non
            Deposit taking NBFC)
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-start">
            <div className="md:col-span-7 space-y-4 text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
              <p>
                Welcome to Rajasthan Global Securities Pvt. Ltd. (RGSPL), a
                leading Non-Banking Financial Company (NBFC) incorporated in
                September 1995.
              </p>
              <p>
                RGSPL is a Middle Layer (ND-SI-NBFC) has been at the forefront
                of financial intermediation for over 29 years, consistently
                delivering growth, stability, and trust in the dynamic
                financial services landscape.
              </p>
              <p>
                At RGSPL, we specialise in identifying and executing investments
                with diversified strategies, loans to real estate developers,
                manage surplus treasury with precision, and offer customised
                financial solutions.
              </p>
              <div className="pt-2 space-y-2">
                <p className="font-semibold text-[#0c343d]">
                  Our operations span across:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Long-term Investments and Short Term Investments.</li>
                  <li>Lending Solutions for Real Estate Developers.</li>
                  <li>Special Situations and diverse arbitrage opportunities.</li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-md border border-black/10">
                <Image
                  src="/images/about-corporate.jpg"
                  alt="Rajasthan Global Securities Pvt. Ltd."
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-black/10 text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
            <p>
              Our business philosophy revolves around value creation through
              strategic asset management, risk-calibrated investments, and
              innovative financial solutions. RGSPL prides itself on market
              neutrality and the ability to navigate volatile markets through
              structured and diversified strategies such as merger arbitrage,
              fixed income arbitrage, and other tailored opportunities.
            </p>
            <p>
              Head by our visionary Managing Director and CEO, Mr. Lalit Dua,
              who brings over 31 years of experience in the financial services
              sector, RGSPL operates with a highly skilled team of
              professionals. Our robust equity research team identifies
              lucrative investment opportunities and ensures optimal returns,
              while our lending solutions are designed to meet the unique
              funding needs of real estate enterprises.
            </p>
            <p>
              RGSPL is a net debt free company. With an asset size of ₹2,050
              crores as of FY 2024, built primarily through internal accruals,
              RGSPL has demonstrated strong financial discipline and growth. Our
              consistent performance, highlighted by our Profit Before Tax (PBT)
              of ₹849.43 crores and Profit After Tax (PAT) of ₹688.97 crores in
              FY 2024, reflects our commitment to sustainable profitability and
              excellence.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Pillars Section */}
      <section className="bg-[#f9f9f9] border-t border-black/10">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 text-center">
            <div className="rounded-lg bg-white border border-black/10 p-7 space-y-3 shadow-sm">
              <h2 className="text-xl font-bold text-[#0c343d]">
                Visionary Leadership
              </h2>
              <p className="text-sm text-[#1c1c1c]/80 leading-relaxed">
                Guided by MD &amp; CEO Lalit Dua with 31+ years of industry
                experience and an expert equity research team.
              </p>
            </div>
            <div className="rounded-lg bg-white border border-black/10 p-7 space-y-3 shadow-sm">
              <h2 className="text-xl font-bold text-[#0c343d]">
                Legacy of Excellence
              </h2>
              <p className="text-sm text-[#1c1c1c]/80 leading-relaxed">
                A 29-year journey of delivering sustainable financial solutions
                as a trusted NBFC.
              </p>
            </div>
            <div className="rounded-lg bg-white border border-black/10 p-7 space-y-3 shadow-sm">
              <h2 className="text-xl font-bold text-[#0c343d]">
                Diversified Expertise
              </h2>
              <p className="text-sm text-[#1c1c1c]/80 leading-relaxed">
                Specializing in long-term investments, special situations, and
                advanced arbitrage strategies.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
