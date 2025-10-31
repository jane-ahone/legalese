import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legalese",
  description: "Browse the Penal Code",
};

export default function ContentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
