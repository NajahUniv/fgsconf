import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/contexts/LanguageContext";
import ClientLayout from "./ClientLayout";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });

export const metadata: Metadata = {
  title: "International Conference for Graduate Students | FGS 2026",
  description: "Horizons of Research and Innovation - Graduate Students' Visions for the Future. An-Najah National University, April 12-13, 2026.",
  keywords: "graduate students, conference, research, innovation, An-Najah University, academic conference",
  openGraph: {
    title: "International Conference for Graduate Students",
    description: "Horizons of Research and Innovation - Graduate Students' Visions for the Future",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${cairo.variable}`} suppressHydrationWarning>
        <LanguageProvider>
          <ClientLayout>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-grow">
                {children}
              </main>
              <Footer />
            </div>
          </ClientLayout>
        </LanguageProvider>
      </body>
    </html>
  );
}
