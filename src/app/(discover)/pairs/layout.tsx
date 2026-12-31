import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pairs",
};

export default function PairsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
