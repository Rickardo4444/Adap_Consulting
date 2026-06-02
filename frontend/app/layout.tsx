import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { getFooter } from "@/lib/footer";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ADAP Consulting",
  description: "Consultoría estratégica y energética",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  /* OBTENER FOOTER DESDE STRAPI */
  const footer = await getFooter();

  return (
    <html lang="es" className="h-full antialiased">

      <body className={`${inter.className} min-h-full flex flex-col`}>

        {/* NAVBAR GLOBAL */}
        <Navbar />

        {/* CONTENIDO */}
        <main className="flex-grow">
          {children}
        </main>

        {/* FOOTER DINAMICO */}
        <Footer footer={footer} />

      </body>
    </html>
  );
}