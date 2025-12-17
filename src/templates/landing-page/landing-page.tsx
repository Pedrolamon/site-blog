import { Hero } from "@/components/hero-section/hero-section";
import { FeatureSection } from "@/components/feature-section/feature-section";
import { Suport } from "@/components/suport/suport";
import { CustomerStory } from "@/components/customer-story-section/customer-story-section";
import { CallToAction } from "@/components/call-to-action/call-to-action";

export function LandingPage() {
  return (
    <>
      <article className="flex flex-col">
        <Hero />
        <FeatureSection />
        <Suport />
        <CustomerStory />
      </article>
    </>
  );
}
