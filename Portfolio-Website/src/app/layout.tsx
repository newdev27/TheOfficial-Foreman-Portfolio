import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Foreman - Roblox Developer Portfolio",
  description: "A passionate Roblox developer with 7+ years of experience creating smooth gameplay systems and intuitive game mechanics.",
  keywords: ["Roblox", "Lua", "Developer", "Game Development", "Foreman"],
  authors: [{ name: "Foreman" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
