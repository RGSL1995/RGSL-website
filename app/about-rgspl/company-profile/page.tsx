import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Company Profile",
};

const FINANCIAL_SNAPSHOT = [
  { label: "Total Asset Base", value: "₹2,658.00 Cr", sub: "FY 2026 Audited" },
  { label: "Net Worth", value: "₹2,620.93 Cr", sub: "Zero Net Leverage" },
  { label: "Investment Portfolio", value: "₹1,921.11 Cr", sub: "Listed & Unlisted" },
  { label: "Loan Book", value: "₹242.90 Cr", sub: "16% - 16.5% Yield" },
];

const PROFILE_SECTIONS = [
  {
    title: "Diversification of Revenue Streams",
    paragraphs: [
      "Transition from a predominantly investment-focused revenue model to a diversified portfolio including credit income through lending and other credit business.",
      "Rajasthan Global Securities Private Limited is focused on creating multiple, synergistic platforms within its credit and alternative assets business and alternative wholesale lending business to drive scalability and long-term growth. Rajasthan Global Securities Private Limited's wholesale lending platform is fully operational and actively engaged in disbursements, targeting fresh loans. It emphasizes collections from its existing book and redeployment of funds into structured credit and real estate. The NBFC operations are having a low-cost structure while delivering a yield of 16% - 16.5%.",
    ],
  },
  {
    title: "Servicing & Advisory",
    paragraphs: [
      "The Company intends to venture into corporate servicing and advisory on the credit side. This strategic expansion in the Credit & Asset business through various verticals is expected to enhance revenue streams and profitability in the long term. Thus, the Company targets to deliver a Return on Equity (RoE) of 20% across all platforms.",
    ],
  },
  {
    title: "Integrated Equity Investments & Credit Business",
    paragraphs: [
      "Rajasthan Global Securities Private Limited is amongst the very few companies in India of this size that is into Equity Investments & Credit/Lending both business verticals making it a unique company with niche business model. On the equity side, the Company is leveraging India's growth potential, focusing on sustainable sectors, investing in large, credible, and high-growth businesses, along with turnaround opportunities, thus ensuring sustainable returns. On the credit front, the company is taking advantage of opportunities in mortgage securitization, supporting clean NBFC balance sheets aligned with government priorities, targeting a vast market, and enhancing credit quality through strategic investments. Together, these efforts form a balanced and disciplined financial strategy.",
    ],
  },
  {
    title: "Strategic Capital Allocation",
    paragraphs: [
      "The company plans to strategically allocate capital between its Equity and Credit divisions to maximize returns. This includes re-deploying 25% of net worth into the lending division and 100% of collections from existing loans and credit substitutes. Thereby, the Company has a medium-term goal to achieve a balanced portfolio mix of 70% equity and 30% credit business.",
    ],
  },
  {
    title: "Maintaining a Strong Balance Sheet",
    paragraphs: [
      "Rajasthan Global Securities Private Limited’s commitment to a strong balance sheet, with zero net leverage is a key enabler of its growth plans. The company intends to maintain zero leverage on the equity side and less than 1x leverage on the credit book.",
    ],
  },
  {
    title: "Strong Management & Governance",
    paragraphs: [
      "Rajasthan Global Securities Private Limited importance of robust governance standards, experienced management teams, and focused execution capabilities as key factors in its investment decisions.",
    ],
  },
  {
    title: "Credit Rating",
    paragraphs: [
      "Rajasthan Global Securities Private Limited has been affirmed a “Long Term Rating of ACQUITE A- (read as Acquite A minus)” by M/s. Acquite Ratings & Research Limited.",
    ],
  },
];

export default function CompanyProfilePage() {
  return (
    <div className="w-full">
      <PageHero title="Company Profile" subtitle="Institutional Overview" />

      {/* Financial Snapshot */}
      <section className="bg-[#f9f9f9] border-b border-black/10">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {FINANCIAL_SNAPSHOT.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-black/10 bg-white p-5 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0c343d]/70">
                  {item.label}
                </p>
                <p className="mt-1.5 font-serif text-2xl font-bold text-[#0c343d]">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-[#1c1c1c]/65">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-4 text-[15.5px] text-[#1c1c1c]/85 leading-relaxed">
          <p>
            Rajasthan Global Securities Private Limited is a registered NBFC
            (Non-Banking Financial Company) established in 1995 and acquired by
            Mr. Lalit Dua and his family. The Company is headquartered in Delhi.
          </p>
          <p>
            The company has traditionally focused on investment activities,
            boasting a sizeable investment portfolio with a strong track record
            of returns. In fiscal year 2020, Rajasthan Global Securities Private
            Limited diversified its operations by marking its entry into the
            lending business.
          </p>
          <p>
            The company is strategically diversifying its portfolio by
            integrating a fully operational credit platform like structured
            lending, wholesale lending, and advisory on lending, while
            maintaining a focus on value creation through disciplined
            investments in both listed and unlisted entities, aiming for a
            balanced approach between equity and credit business portfolio mix
            in a ratio of 75:25 in the future. As per FY 2026 audited
            financials, Rajasthan Global Securities Private Limited had a total
            asset base of Rs. 2,658.00 crore with Rs. 1,921.11 crore allocated
            to investments and Rs. 242.90 crore representing its loan book. It
            boasts a robust balance sheet, with a net worth of Rs. 2,620.93
            crores as per FY 2026 audited financials, and zero net leverage.
          </p>
        </div>
      </section>

      {/* Strategic Pillars */}
      <section className="bg-[#f9f9f9] border-t border-black/10">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROFILE_SECTIONS.map((sec, idx) => (
              <div
                key={sec.title}
                className={`rounded-xl border border-black/10 bg-white p-7 shadow-sm space-y-3 ${
                  idx === PROFILE_SECTIONS.length - 1 ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="h-6 w-1 rounded-full bg-[#d4a843]" />
                  <h3 className="text-xl font-bold text-[#0c343d]">
                    {sec.title}
                  </h3>
                </div>
                {sec.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15px] text-[#1c1c1c]/85 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
