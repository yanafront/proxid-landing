import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ProblemSection from "@/components/problem-section";
import SolutionSection from "@/components/solution-section";
import AudienceSection from "@/components/audience-section";
import BenefitsSection from "@/components/benefits-section";
import PricingSection from "@/components/pricing-section";
import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";
import ParallaxDivider from "@/components/parallax-divider";
import ScrollIndicator from "@/components/scroll-indicator";

export default function Home() {
  return (
    <div className="bg-pure-black text-white font-sans overflow-x-hidden">
      <Navigation />
      <ScrollIndicator />
      <HeroSection />
      <ParallaxDivider direction="down" intensity={0.3} />
      <ProblemSection />
      <ParallaxDivider direction="up" intensity={0.4} />
      <SolutionSection />
      <ParallaxDivider direction="down" intensity={0.2} />
      <AudienceSection />
      <ParallaxDivider direction="up" intensity={0.3} />
      <BenefitsSection />
      <ParallaxDivider direction="down" intensity={0.2} />
      <PricingSection />
      <ParallaxDivider direction="up" intensity={0.1} />
      <CTASection />
      <Footer />
    </div>
  );
}
