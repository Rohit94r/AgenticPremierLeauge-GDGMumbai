import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { CursorGlow } from "@/components/animations/cursor-glow";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "ExplainMyCode AI | AI Software Architect for Modern Codebases",
  description:
    "Analyze AI-generated codebases, detect technical debt, visualize architecture, and improve production readiness with an AI software architect.",
  metadataBase: new URL("https://explainmycode.ai"),
  openGraph: {
    title: "ExplainMyCode AI",
    description: "AI Software Architect for Modern Codebases",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geist.variable} ${geistMono.variable} ${inter.variable} font-sans antialiased`}>
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
