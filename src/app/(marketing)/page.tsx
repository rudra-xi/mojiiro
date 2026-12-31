import {
  CtaBanner,
  FaqSection,
  FeatureGrid,
  Hero,
} from "@/components/marketing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
