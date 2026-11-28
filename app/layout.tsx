import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mtaani Connect - Kenya Dating",
  description: "Location-based dating app for people in Kenya. Connect with nearby matches in Nairobi, Mombasa, Kisumu and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-pink-50 to-purple-50 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
