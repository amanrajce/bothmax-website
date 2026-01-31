import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";

// 1. IMPORT YOUR COMPONENTS
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer"; // ✅ Uncommented

// Font Setup
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// METADATA
export const metadata: Metadata = {
  title: {
    template: "%s | Bothmax Medical Services",
    default: "Bothmax Medical Services | Cashless Billing Experts",
  },
  description: "End-to-end cashless billing solutions for hospitals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-white text-slate-900`}
      >
        {/* Layout Wrapper: Ensures Footer stays at bottom */}
        <div className="flex flex-col min-h-screen">
          
          {/* 2. HEADER */}
          <Header />
          
          {/* Main Content: Grows to fill space */}
          {/* pt-16 is REQUIRED because Header is fixed height (h-16) */}
          <main className="flex-grow pt-16">
            {children}
          </main>

          {/* 3. FOOTER */}
          <Footer /> {/* ✅ Uncommented */}
          
        </div>
      </body>
    </html>
  );
}