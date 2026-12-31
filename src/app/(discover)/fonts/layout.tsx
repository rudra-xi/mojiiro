import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fonts",
};

export default function PairsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
