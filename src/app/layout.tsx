import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar/page";
import Footer from "@/components/Footer/page";

// Website-er metadata set kora hocche
export const metadata: Metadata = {
  title: "Luxora - Where Luxury Meets Comfort",
  description: "Book premium stays at the world’s most elegant hotels.",
};

// RootLayout component, ja shob page-ke wrap korbe
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      {/* Head tag-e Google Fonts link add kora hoyeche */}
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-poppins bg-luxora-bg">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

