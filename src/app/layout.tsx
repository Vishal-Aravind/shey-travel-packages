import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import LayoutProvider from "@/layout-provider/index";

export const metadata: Metadata = {
  title: "SheyTravelPackages",
  description: "Book your travel packages with SheyTravelPackages",
};

const MontserratFont = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${MontserratFont.className} antialiased`}
      >
        <LayoutProvider>
        {children}
        </LayoutProvider>
        <Toaster/>
      </body>
    </html>
  );
}
