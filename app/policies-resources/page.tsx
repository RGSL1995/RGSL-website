import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Policies & Resources",
};

interface PolicyCategory {
  title: string;
  items: { label: string; href?: string }[];
}

const POLICY_CATEGORIES: PolicyCategory[] = [
  {
    title: "Audit Related Policies",
    items: [
      { label: "Policy for Statutory Auditors" },
      {
        label: "Statutory Audit Policy",
        href: "https://drive.google.com/file/d/1u9CAoUXTh6YFzVbZQkRsmlh-lvb7R3Qp/view?usp=drive_link",
      },
    ],
  },
  {
    title: "Corporate Social Responsibility",
    items: [
      {
        label: "CSR Policy",
        href: "https://drive.google.com/file/d/1LAH5easd0iSLEizyfH23wSJDHgKrT3h-/view?usp=drive_link",
      },
      {
        label: "CSR Plan",
        href: "https://drive.google.com/file/d/15EYdG18xv91Gkt2EbvbxHIpaIqMZZ9Dh/view?usp=drive_link",
      },
      {
        label: "CSR Disclosure",
        href: "https://drive.google.com/file/d/1ET8i_hvYxliB1QpoSl3ZcczUBXYbpc1G/view?usp=drive_link",
      },
    ],
  },
  {
    title: "Code of Conduct",
    items: [
      {
        label: "Code of Conduct for Employees",
        href: "https://drive.google.com/file/d/1Cm5da9CAV0rDDt6DEuDJfKm6AOQWsOFj/view?usp=drive_link",
      },
      {
        label: "Code of Conduct for Board Members & KMPs",
        href: "https://drive.google.com/file/d/1FmvMIU52L7RU4osMV_-y3b41jYnh_-8F/view?usp=drive_link",
      },
      {
        label: "Corporate Governance Code",
        href: "https://drive.google.com/file/d/17WAQaASwEV5l8npjOrUx5_KDYSGLGhlm/view?usp=drive_link",
      },
    ],
  },
  {
    title: "IT Policies",
    items: [{ label: "Information Technology Policy" }],
  },
  {
    title: "Grievance Redressal Management",
    items: [
      {
        label: "Grievance Redressal Mechanism Flowchart",
        href: "https://drive.google.com/file/d/1_mTYzpJQCBIrDZbNnPCY6XjmGbwq-0sc/view?usp=drive_link",
      },
      {
        label: "Grievance Redressal Mechanism in English",
        href: "https://drive.google.com/file/d/1pDXtkAo-iBocx2TGDwY8rcteeAmMlw6M/view?usp=drive_link",
      },
      {
        label: "Grievance Redressal Mechanism in Hindi",
        href: "https://drive.google.com/file/d/1z3hXaQ2vXin1VFXbdvEZEaHoFgF3z5aX/view?usp=drive_link",
      },
    ],
  },
  {
    title: "Scale Based Regulations",
    items: [
      {
        label: "Compensation, Nomination and Remuneration Policy",
        href: "https://drive.google.com/file/d/1toXBL4-IbPdUgxaz6_We9R9cVX1IUT10/view?usp=drive_link",
      },
      {
        label: "Consumer Education Literature",
        href: "https://drive.google.com/file/d/1faoYAqL-nxarkAovWzIKTbyZ2ivQE5rs/view?usp=drive_link",
      },
      {
        label: "Interest Rate Policy",
        href: "https://drive.google.com/file/d/11rjHz6KZNl84j4eIkVsc4LDn_-GSxncQ/view?usp=drive_link",
      },
      {
        label: "Disclosure Policy",
        href: "https://drive.google.com/file/d/1Cx6FB5XlkWZDEF4uoyCBQukxgBFm4BhE/view?usp=drive_link",
      },
      {
        label: "Website Disclaimer",
        href: "https://drive.google.com/file/d/14dZnftNt7zAriDMun4WwS2Di8MMggNbV/view?usp=drive_link",
      },
      {
        label: "Website Privacy Policy",
        href: "https://drive.google.com/file/d/1-Xa35x8G_fwz_RpIK2gnASsNb8MyKBZ0/view?usp=drive_link",
      },
      {
        label: "Related Party Transaction April 2025",
        href: "https://drive.google.com/file/d/1SQNLPHH1u3QnF7d4AJIo83lrFULdiSN6/view?usp=drive_link",
      },
      {
        label: "Loan and Advance Policy",
        href: "https://drive.google.com/file/d/1pNPqHJ1iEZKxO_gJ2PUKtAYOsxDWcXHL/view?usp=drive_link",
      },
      {
        label: "Fair Practice Code",
        href: "https://drive.google.com/file/d/1h3dIX2CfkG2G-bNLXkIiznKryBS3in5_/view?usp=drive_link",
      },
      {
        label: "Policy for Outsourcing of Financial Services",
        href: "https://drive.google.com/file/d/1oIhS0e-PJIkcAcniovsdRW1kE8SzPHUA/view?usp=drive_link",
      },
      {
        label: "Pricing Policy",
        href: "https://drive.google.com/file/d/1e1dTn0Cl16h45NYu-I6xtwX6W858ZpxC/view?usp=drive_link",
      },
      {
        label: "Fraud Risk Management Policy",
        href: "https://drive.google.com/file/d/10rn9DXLZNT2tHhD82iIXmnrxKzTmhsNL/view?usp=drive_link",
      },
      {
        label: "Risk Management Policy",
        href: "https://drive.google.com/file/d/1KDsXEctC8c8Z5A6qAMSoE5xgCn3PmvXw/view?usp=drive_link",
      },
      {
        label: "Interest Rate Model",
        href: "https://drive.google.com/file/d/1NGE4H5MkTtEuobzxmcjS5nBARSTkxxKn/view?usp=drive_link",
      },
      {
        label: "Income Recognition & Asset Classification Policy",
        href: "https://drive.google.com/file/d/1dZHo0HHwTLA--PQrnzPfkkA6aH-Be1-i/view?usp=drive_link",
      },
      {
        label: "Investment Policy",
        href: "https://drive.google.com/file/d/1-NyiGlpQiEeluRxPQ07-WJse4v3tl_rC/view?usp=drive_link",
      },
      {
        label: "Related Party Transactions Policy",
        href: "https://drive.google.com/file/d/18IhjxLREaJS7jZFSgmeAC65X9jrxR6zs/view?usp=drive_link",
      },
    ],
  },
  {
    title: "KYC",
    items: [
      {
        label: "KYC & AML Policy",
        href: "https://drive.google.com/file/d/1sIVf5QEtkK9wx7Q-a3QI5-eJeaXwCRdQ/view?usp=drive_link",
      },
    ],
  },
  {
    title: "Awareness Policies",
    items: [
      {
        label: "Consumer Awareness",
        href: "https://drive.google.com/file/d/1r4eG3ClqjwVjTlwUcuEKERw1uRS_JYqm/view?usp=drive_link",
      },
      {
        label: "Sanchaar Sarthi",
        href: "https://drive.google.com/file/d/1O4Ydzfuaf037dAmKpjQqL9YsynoyFhxX/view?usp=drive_link",
      },
      {
        label: "DNC-All Language",
        href: "https://drive.google.com/file/d/1oZuBzYE5nDJayuxthc0RhksqoHxdRxTe/view?usp=drive_link",
      },
      {
        label: "Cyber Security Drills and Simulations",
        href: "https://drive.google.com/file/d/1pvEk81kHrZ3RJ1X08Ot_DWH1eAYjGe8v/view?usp=drive_link",
      },
      {
        label: "Fraudulent Stock Market APPS and Websites",
        href: "https://drive.google.com/file/d/1e_oEj_hl9wKwPiOXyvvzCiMQWtky0LeQ/view?usp=drive_link",
      },
      {
        label: "Reporting Investment Scams in INDIA",
        href: "https://drive.google.com/file/d/1O2KOr9XgYhItC5k9cJoipyV5ZbIQlD6y/view?usp=drive_link",
      },
    ],
  },
];

export default function PoliciesResourcesPage() {
  return (
    <div className="w-full">
      <PageHero title="Policies & Resources" />

      <div className="divide-y divide-black/10">
        {POLICY_CATEGORIES.map((category, idx) => (
          <section
            key={category.title}
            className={idx % 2 === 0 ? "bg-white" : "bg-[#f9f9f9]"}
          >
            <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-[#0c343d]">
                {category.title}
              </h3>
              <ul className="space-y-2.5">
                {category.items.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[15.5px] font-medium text-[#0c343d] hover:underline"
                      >
                        <span>{item.label}</span>
                        <span className="text-xs text-[#0c343d]/60">↗</span>
                      </a>
                    ) : (
                      <span className="text-[15.5px] text-[#1c1c1c]/80">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
