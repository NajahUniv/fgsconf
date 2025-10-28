import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "International Conference for Graduate Students | FGS 2026",
  description: "Horizons of Research and Innovation - Graduate Students' Visions for the Future. An-Najah National University, August 15-17, 2026.",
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
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
