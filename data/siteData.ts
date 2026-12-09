export interface NavItem {
  label: string;
  href?: string;
  external?: boolean;
  children?: {
    label: string;
    href: string;
    external?: boolean;
  }[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/home",
  },
  {
    label: "About RGSPL",
    children: [
      { label: "About Us", href: "/about-rgspl/about-us" },
      { label: "Board of Directors", href: "/about-rgspl/board-of-directors" },
      {
        label: "Experienced Team Members",
        href: "/about-rgspl/experienced-team-members",
      },
      { label: "Mission & Vision", href: "/about-rgspl/mission-vision" },
      { label: "Partners", href: "/about-rgspl/partners" },
      { label: "Company Profile", href: "/about-rgspl/company-profile" },
      { label: "Business Model", href: "/about-rgspl/business-model" },
      { label: "Contact with us", href: "/about-rgspl/contact-with-us" },
      {
        label: "Grievance Redressal Flow",
        href: "https://drive.google.com/file/d/1lRPVpi_oOfjYK8vt-8vwXWs9Lit9nVtZ/view?usp=drive_link",
        external: true,
      },
    ],
  },
  {
    label: "Products",
    children: [{ label: "Loan Services", href: "/products/loan-services" }],
  },
  {
    label: "Reports",
    children: [{ label: "Annual Returns", href: "/reports/annual-returns" }],
  },
  {
    label: "Career",
    children: [
      { label: "Join us", href: "/career/join-us" },
      {
        label: "Current Opportunities",
        href: "/career/current-opportunities",
      },
    ],
  },
];

export const FOOTER_POLICIES = [
  { label: "Audit Related Policies", href: "/policies-resources" },
  { label: "Code of Conduct", href: "/policies-resources" },
  { label: "Corporate Social Responsibility", href: "/policies-resources" },
  { label: "KYC & AML Policy", href: "/policies-resources" },
  { label: "Awareness", href: "/policies-resources" },
];

export const FOOTER_SUPPORT = [
  {
    label: "Grievance Redressal Mechanism Flowchart",
    href: "https://drive.google.com/file/d/1_mTYzpJQCBIrDZbNnPCY6XjmGbwq-0sc/view?usp=drive_link",
    external: true,
  },
  {
    label: "Consumer Education Literature",
    href: "https://drive.google.com/file/d/1faoYAqL-nxarkAovWzIKTbyZ2ivQE5rs/view?usp=drive_link",
    external: true,
  },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/terms-conditions", external: false },
  {
    label: "Privacy Policy",
    href: "https://drive.google.com/file/d/1-Xa35x8G_fwz_RpIK2gnASsNb8MyKBZ0/view?usp=drive_link",
    external: true,
  },
  { label: "Public Disclosures", href: "/public-disclosures", external: false },
  { label: "Policies & Resources", href: "/policies-resources", external: false },
];

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  shortRole: string;
  category: "board" | "team";
  initials: string;
  image?: string;
  bio: string[];
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: "lalit-dua",
    name: "Mr. Lalit Dua",
    role: "Promoter, Managing Director & Chief Executive Officer",
    shortRole: "Managing Director & CEO",
    category: "board",
    initials: "LD",
    bio: [
      "Mr. Lalit Dua is the Promoter, Managing Director and Chief Executive Officer of Rajasthan Global Securities Private Limited (RGSPL). A seasoned financial strategist and entrepreneur, he brings over three decades of experience in capital markets, investment strategy, special situations, private equity, SME investing and structured lending. Since entering the Indian capital markets in the early 1990s, he has developed deep expertise in equity research, value investing, mergers and acquisitions, open offers, delistings, special-situation arbitrage, IPO investments and strategic capital deployment, guided by a disciplined investment philosophy combining rigorous research, prudent risk management and a long-term approach to value creation.",
      "Under his leadership, RGSPL has evolved into a systemically important, RBI-registered Non-Banking Financial Company and a recognised Qualified Institutional Buyer, with diversified capabilities across public-market investments and lending. He has guided the Company's growth entirely through internally generated capital and strong governance, building a net worth exceeding ₹2,500 crore as of 31 March 2025 from an original equity base of approximately ₹29.57 lakh, without any external equity dilution. He is a commerce graduate from the University of Delhi, regularly shares his insights on SME investing and special-situation arbitrage through industry forums, seminars and podcasts, and was conferred the Bharat Gaurav Award at the House of Commons, British Parliament, London, in July 2025.",
    ],
  },
  {
    slug: "rama-chandran-nair",
    name: "Mr. Rama Chandran Nair",
    role: "Director",
    shortRole: "Director",
    category: "board",
    initials: "RN",
    bio: [
      "Mr. Rama Chandran Nair has been associated with RGSPL since 2005, bringing over 21 years of committed leadership at the Company and more than 37 years of overall professional experience in the financial services industry, particularly in the Non-Banking Financial Company (NBFC) domain. As a Director, he has been at the forefront of managing the Company's day-to-day operations and plays a pivotal role in overseeing RBI-related compliance, with a hands-on approach to internal governance grounded in a robust understanding of finance, company law and regulatory frameworks.",
      "His areas of expertise span NBFC operations and governance, statutory and regulatory adherence, operational oversight and internal controls, and director-level leadership and board functioning. He holds a Bachelor of Arts degree from Mar Athanasios College, University of Kerala, and his long-standing presence has been central to maintaining RGSPL's standing as a transparent and well-governed financial institution.",
    ],
  },
  {
    slug: "sumit-goel",
    name: "Mr. Sumit Goel",
    role: "Independent Director",
    shortRole: "Independent Director",
    category: "board",
    initials: "SG",
    bio: [
      "Mr. Sumit Goel is the Co-Founder and Chief Operating Officer (COO) of Infinitum Advisory, bringing over two decades of experience in the financial services industry. A Chartered Accountant by qualification, he has held key positions at leading financial institutions, including ICICI Bank and HSBC, and spent the majority of his career with the Kotak Group, where he most recently headed the Structured Lending book for the North and East regions, managing a portfolio of approximately USD 1 billion.",
      "At Infinitum Advisory, he leverages his expertise in structured debt and equity fundraising, working with both listed and unlisted companies. His extensive network spanning banks, alternative investment funds (AIFs), venture capital and private equity firms, and large family offices supports his focus on navigating complex financial landscapes and delivering structured financing and fundraising solutions to clients.",
    ],
  },
  {
    slug: "ayussh-mittaal",
    name: "Mr. Ayussh Mittaal",
    role: "Independent Director",
    shortRole: "Independent Director",
    category: "board",
    initials: "AM",
    bio: [
      "Ayussh Mittaal is an Indian Chartered Accountant, qualified in November 2016, and an investment banker recognised for his expertise in market research and technical strategy across the equity markets. He is the Founder of RPM Capital Pte Ltd, a Singapore-based proprietary firm pioneering active forex management through advanced automated channels, where he also oversees a range of financial and non-financial functions and advises clients on company incorporation, compliance, cross-border taxation and fund management services.",
      "He serves as an Independent Director on the board of Behari Lal Engineering Pvt Ltd, which is preparing for a public listing in 2026, and separately handles internal audit, risk and promoter management at CSL Finance Ltd. He advises numerous startups and small-to-medium enterprises on stock-exchange listing and financial due diligence, develops IT-based execution algorithms and platforms used by hedge funds, mutual funds and major brokers across India, and works with anchor investors and HNIs on private equity placement and pre-IPO seed funding.",
    ],
  },
  {
    slug: "manish-chauhan",
    name: "Mr. Manish Chauhan",
    role: "Chief Financial Officer",
    shortRole: "Chief Financial Officer (CFO)",
    category: "team",
    initials: "MC",
    image: "/images/team/manish-chauhan.webp",
    bio: [
      "Mr. Manish Chauhan is the Chief Financial Officer of RGSPL and has been associated with the Company for over 19 years. He holds a Bachelor of Commerce (B.Com.) degree and possesses extensive experience in finance, accounting, taxation, regulatory reporting and financial management, built up over a long-standing association that has given him a deep understanding of the Company's operations and financial processes.",
      "As CFO, he plays a central role in overseeing RGSPL's financial reporting, internal financial controls, statutory compliances, budgeting and overall financial governance functions that sit at the core of an NBFC's regulatory and operational integrity.",
    ],
  },
  {
    slug: "sanjay-kumar",
    name: "Mr. Sanjay Kumar",
    role: "Grievance Redressal Officer",
    shortRole: "Grievance Redressal Officer",
    category: "team",
    initials: "SK",
    bio: [
      "Mr. Sanjay Kumar is the Grievance Redressal Officer of RGSPL and has been associated with the Company for over 29 years. He holds a Bachelor of Commerce (B.Com.) degree and possesses extensive experience in customer service, grievance handling and operational processes, developed over a long institutional tenure with the Company.",
      "In his role, he is responsible for addressing and resolving customer grievances in a fair, transparent and timely manner, supporting RGSPL's commitment to regulatory compliance and high standards of customer service.",
    ],
  },
  {
    slug: "raj-nandini-jain",
    name: "Ms. Raj Nandini Jain",
    role: "Group Company Secretary and Chief Compliance Officer",
    shortRole: "Group Company Secretary & Chief Compliance Officer",
    category: "team",
    initials: "RJ",
    image: "/images/team/raj-nandini-jain.jpg",
    bio: [
      "Ms. Raj Nandini Jain is the Group Company Secretary and Chief Compliance Officer of RGSPL, with over 12 years of experience across regulatory compliance, corporate governance, legal and secretarial functions, risk management and financial services, including prior roles at Aryadhan Financial Solutions, Natural Cemeco, Lord Fincap, Hindustan Zinc and ING Vysya Bank. A qualified Company Secretary and an MBA in Finance, she has developed substantial expertise across the banking, manufacturing and NBFC sectors including both Middle Layer and Base Layer NBFCs covering RBI Master Directions and regulatory frameworks, supervisory expectations, compliance-risk assessment, statutory and regulatory reporting, and policy implementation.",
      "She leads a dedicated team of compliance professionals and oversees RGSPL's independent compliance function, adopting a forward-looking, technology-driven approach that uses AI and compliance-management tools to track regulatory obligations, strengthen documentation and support timely escalation, while ensuring all compliance decisions remain subject to professional judgment, human oversight, confidentiality and appropriate information-security safeguards. She advises the Board and senior management on regulatory developments and compliance risks and serves as a principal liaison with regulatory authorities.",
    ],
  },
];
