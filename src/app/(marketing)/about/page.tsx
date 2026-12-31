import type { Metadata } from "next";
import { CtaBanner } from "@/components/marketing";
import {
  AboutHero,
  MissionBlock,
  TechStack,
} from "@/components/marketing/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mojiiro is a curated font-pairing and shadcn theme gallery built by rudra-xi.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionBlock />
      <TechStack />
      <CtaBanner />
    </>
  );
}
