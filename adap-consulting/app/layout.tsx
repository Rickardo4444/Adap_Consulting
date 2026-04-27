import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ADAP Consulting",
  description: "Consultoría estratégica y energética",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${inter.className} min-h-full flex flex-col`}>
        
        {/* Navbar global */}
        <Navbar />

        {/* Contenido de cada página */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Footer global */}
        <Footer />

      </body>
    </html>
  );
}