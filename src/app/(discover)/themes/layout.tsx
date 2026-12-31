import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Themes",
};

export default function ThemesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
