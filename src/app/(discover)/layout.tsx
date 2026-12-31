import { SiteFooter, SiteHeader } from "@/components";
import { BrowseShell } from "@/components/mojiiro/browse-shell";

export default function DiscoverLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <BrowseShell>{children}</BrowseShell>
      <SiteFooter />
    </div>
  );
}
