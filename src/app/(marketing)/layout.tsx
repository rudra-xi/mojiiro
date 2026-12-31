import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components";

export const metadata: Metadata = {
  title: "Home",
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </div>
  );
}
