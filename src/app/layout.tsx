import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ModelCents — Spend smarter on every token.",
  description:
    "Free LLM workload cost-intelligence tool to analyze model usage, compare quality-compatible alternatives, and estimate token optimization savings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F3F6FA] font-sans text-[#101B2D] antialiased">
        {children}
      </body>
    </html>
  );
}
