import type { Metadata } from "next";
import { SITE_NAME } from "@/components/siteConfig";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import BuyProduct from "@/components/BuyProduct";
import FAQ from "@/components/FAQ";
import BigWhy from "@/components/BigWhy";
import ProblemSolving from "@/components/ProblemSolving";
import WhoIsThisFor from "@/components/WhoIsThisFor";
import SizingExplanation from "@/components/SizingExplanation";
import FinalCTA from "@/components/FinalCTA";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Essential Everyday Hoodie`,
  description: "Experience comfort you'll want every day with the Essential Everyday Hoodie. Available in Midnight Black, Ocean Blue, Steel Gray, and Forest Green. Featuring a soft brushed interior feel, relaxed everyday fit, and lightweight warmth without bulk.",
  keywords: [
    "Code Hoodie",
    "Essential Everyday Hoodie",
    "comfortable hoodie",
    "relaxed fit hoodie",
    "streetwear hoodie",
    "premium cotton hoodie",
  ],
  openGraph: {
    title: `${SITE_NAME} | Essential Everyday Hoodie`,
    description: "Experience comfort you'll want every day with the Essential Everyday Hoodie. Premium fabric, relaxed fit, and timeless styling in four colors.",
    url: "https://code-hoodie.example.com",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Essential Everyday Hoodie`,
    description: "Experience comfort you'll want every day with the Essential Everyday Hoodie. Premium fabric, relaxed fit, and timeless styling.",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Trust />
      <BigWhy />
      <BuyProduct />
      <FAQ />
      <SizingExplanation />
      <ProblemSolving />
      <WhoIsThisFor />
      <FinalCTA />
      <ContactSection />
    </main>
  );
}
