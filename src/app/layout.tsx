import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "TRISKN | Science-Backed Skincare",
  description: "Clinically designed, dermatologically trusted skincare. Discover our premium collection of serums, moisturizers, face creams, and cleansers.",
  keywords: "skincare, dermatology, serum, moisturizer, face cream, cleanser, clinical skincare, TRISKN",
  openGraph: {
    title: "TRISKN | Science-Backed Skincare",
    description: "Clinically designed, dermatologically trusted skincare",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${dmSans.variable} ${plusJakarta.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
