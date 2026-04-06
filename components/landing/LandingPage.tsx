import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { InstallSection } from "@/components/landing/InstallSection";
import { PreviewSection } from "@/components/landing/PreviewSection";
import { TrustSection } from "@/components/landing/TrustSection";
import { MarketingFooter } from "@/components/site/MarketingFooter";
import { MarketingNav } from "@/components/site/MarketingNav";

export function LandingPage() {
  return (
    <>
      <MarketingNav />
      <main>
        <HeroSection />
        <PreviewSection />
        <FeaturesSection />
        <TrustSection />
        <InstallSection />
      </main>
      <MarketingFooter />
    </>
  );
}
