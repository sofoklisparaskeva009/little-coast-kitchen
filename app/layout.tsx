import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { MenuModalProvider } from "@/context/MenuModalContext";
import FullMenuModal from "@/components/FullMenuModal";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Little Coast - Mediterranean Kitchen",
  description: "Seasonal coastal dining and wood-fired Mediterranean flavors along the harbor.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-[#05111D] text-[#F8F1E8] font-sans antialiased min-h-screen">
        <MenuModalProvider>
          {children}
          <FullMenuModal />
        </MenuModalProvider>
      </body>
    </html>
  );
}
