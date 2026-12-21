import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ChurnShield — Customer retention platform",
  description: "ChurnShield helps your team and AI agents spot churn risk early and grow every account.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} antialiased`}>
      <body className="min-h-screen font-sans text-slate-900">{children}</body>
    </html>
  );
}
