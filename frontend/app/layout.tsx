
import "./globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "AAMUSH AI | Integrated Intelligence Platform",
    template: "%s | AAMUSH AI",
  },
  description:
    "AAMUSH AI is an integrated artificial intelligence platform for persistent memory, analytical continuity, research intelligence, intellectual articulation, image generation and 3D asset generation.",
  applicationName: "AAMUSH AI",
  keywords: [
    "AAMUSH AI",
    "Artificial Intelligence",
    "Research Intelligence",
    "Persistent Memory",
    "Analytical Intelligence",
    "Image Generation",
    "3D Asset Generation",
  ],
  authors: [
    {
      name: "Dr. James K. Mushi, PhD",
    },
  ],
  creator: "AAMUSH TECHNOLOGY",
  publisher: "AAMUSH TECHNOLOGY",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
