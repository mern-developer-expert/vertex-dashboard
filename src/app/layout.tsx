import type { Metadata } from "next";
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import "./globals.css";

export const metadata: Metadata = {
  title: "Vertex Markets | Secure Crypto Trading",
  description: "The world's most secure crypto trading platform. Built for the next generation of financial freedom.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-dark-bg text-white antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
