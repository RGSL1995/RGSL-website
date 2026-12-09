import type { Metadata } from "next";
import { HomePageContent } from "@/components/HomePageContent";

export const metadata: Metadata = {
  title: "Home",
};

export default function HomePage() {
  return <HomePageContent />;
}
