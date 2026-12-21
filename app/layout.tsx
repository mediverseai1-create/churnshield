import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ChurnShield: AI-native revenue retention for B2B",
  description: "ChurnShield is the AI engine that scores account health, quantifies ARR at risk and recommends the next action for B2B revenue teams.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} antialiased`}>
      <body className="min-h-screen font-sans text-slate-900">{children}</body>
    </html>
  );
}
