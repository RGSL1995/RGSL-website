import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Business Model",
};

const BUSINESS_MODEL_ITEMS = [
  {
    title: "Long-Term Investments",
    description:
      "Rajasthan Global Securities Private Limited’s core business revolves around identifying and making long-term investments in value-driven opportunities across sectors to achieve sustainable returns.",
  },
  {
    title: "Special Situations and Arbitrage",
    description:
      "The company deploys its surplus treasury in special situations, leveraging arbitrage strategies such as merger arbitrage, fixed-income arbitrage, dividend arbitrage, bonus arbitrage, OFS arbitrage, merger and demerger, QIB, derivative arbitrage, cash-futures arbitrage, and other market-neutral opportunities to derive short-term profits.",
  },
  {
    title: "Primary Market Participation",
    description:
      "Rajasthan Global Securities Private Limited actively invests in the primary market as a Qualified Institutional Buyer (QIB), applying for IPOs of both mainboard and listed and SME companies, including anchor participation providing direct growth capital.",
  },
  {
    title: "Lending Operations",
    description:
      "Rajasthan Global Securities Private Limited supports real estate developers by offering tailored funding solutions. The company provides structured loans secured through collateral or cash flows managed under an escrow mechanism, aligning funding with project lifecycles.",
  },
  {
    title: "Providing direct growth capital",
    description:
      "Supporting companies of all sizes including small, medium, big, SME, and Mainboard companies by participating in the equity and all stages including venture capitals, seed funding, early stage participation, pre-IPO, participation in IPOs and taking anchor allotment of both mainboard and SME companies.",
  },
  {
    title: "Efficient Treasury Management",
    description:
      "The company follows a disciplined approach to deploying surplus funds into short-term opportunities while maintaining liquidity and ensuring proper asset-liability management (ALM).",
  },
];

const STRATEGY_ITEMS = [
  {
    title: "Diversified Growth Focus",
    description:
      "The strategy prioritizes a balanced mix of long-term investments and short-term profit generation through market-neutral arbitrage strategies.",
  },
  {
    title: "Risk Management",
    description:
      "The company focuses on creating market-neutral profits and minimizing risk exposure through diversified investments, special situations, and arbitrage strategies.",
  },
  {
    title: "Lending Expansion",
    description:
      "Rajasthan Global Securities Private Limited aims to strengthen its lending operations, with a special focus on supporting real estate developers through customized financial solutions secured against project collateral or cash flows.",
  },
  {
    title: "Primary Market Dominance",
    description:
      "Rajasthan Global Securities Private Limited continues to capitalize on opportunities in the IPO market, maintaining its position as a key QIB participant and focusing on high-potential companies.",
  },
  {
    title: "Operational Resilience",
    description:
      "The company ensures consistent profitability by following a prudent financial strategy and maintaining a strong balance sheet. It has never incurred losses in its 29-year history, except for a notional loss in FY 2019-20 that to on an Ind AS basis only.",
  },
  {
    title: "Self-Reliance and Liquidity Management",
    description:
      "While the company occasionally borrows to address short term asset liability mismatches, it remains primarily a net debt free company, highlighting its strong liquidity position.",
  },
];

export default function BusinessModelPage() {
  return (
    <div className="w-full">
      <PageHero title="Business Model and Business Strategy" />

      {/* Business Model */}
      <section className="bg-[#f9f9f9] border-b border-black/10">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0c343d]">
            Business Model
          </h2>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-5">
          {BUSINESS_MODEL_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-black/10 bg-[#f9f9f9]/50 p-6 space-y-2"
            >
              <h3 className="font-sans text-lg font-bold text-[#0c343d]">
                {item.title}
              </h3>
              <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Business Strategy */}
      <section className="bg-[#f9f9f9] border-y border-black/10">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#0c343d]">
            Business Strategy
          </h3>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-5">
          {STRATEGY_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-black/10 bg-[#f9f9f9]/50 p-6 space-y-2"
            >
              <h4 className="font-sans text-lg font-bold text-[#0c343d]">
                {item.title}
              </h4>
              <p className="text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
