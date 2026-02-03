import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Sajid | Modern Portfolio",
  description: "Premium multi-page portfolio built with Next.js, Tailwind CSS & TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-linear-to-b from-[#06070B] to-[#05060A] text-white">
        <Navbar />
        <main className="max-w-6xl mx-auto px-6 md:px-10 py-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
