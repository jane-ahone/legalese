import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/ui/layout/Footer";

export const metadata: Metadata = {
  title: "Legalese",
  description: "Browse the Penal code",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}

        <Footer />
      </body>
    </html>
  );
}
