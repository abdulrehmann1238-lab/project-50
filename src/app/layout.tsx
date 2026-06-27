import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/providers/ClientLayout";

export const metadata: Metadata = {
  title: "ATELIER | Coffee, Automotive & Bespoke Expeditions",
  description: "An editorial luxury lifestyle brand expressing the intersections of single-origin coffee, vintage automotive restoration, and slow curated travel.",
  openGraph: {
    title: "ATELIER | Lifestyle Co-op",
    description: "An editorial luxury lifestyle brand expressing the intersections of single-origin coffee, vintage automotive restoration, and slow curated travel.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0B0B0B]">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
