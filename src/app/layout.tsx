import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "FundFlow AI | Investor Package Microservice",
  description: "Autonomous AI Microservice in StartupOS Incubator for Pitch Decks, Valuations, and Financial Projections.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="flex bg-[#0B0F19] text-slate-100 min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Header />
          <main className="p-8 overflow-y-auto flex-1">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
