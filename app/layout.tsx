
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TernakSync | Smart Livestock Ecosystem",
  description:
    "Platform digital peternakan modern yang menghubungkan peternak dan pembeli melalui marketplace dan teknologi IoT.",
  applicationName: "TernakSync",
  keywords: [
    "TernakSync",
    "Smart Livestock",
    "Marketplace Ternak",
    "Peternakan Digital",
    "IoT Peternakan",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
