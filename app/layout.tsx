import type { Metadata } from "next";
import { DM_Sans, Merriweather } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "rgslgroup.com",
    template: "%s | rgslgroup.com",
  },
  description:
    "Rajasthan Global Securities Pvt. Ltd. (RGSPL) — RBI-registered Middle Layer NBFC (ND-SI-NBFC) with a 29-year legacy in investments, trading, IPOs, special situations, and lending solutions.",
  icons: {
    icon: "/images/image.png",
    apple: "/images/image.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${merriweather.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1c1c1c]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
