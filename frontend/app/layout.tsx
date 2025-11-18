import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Keep Notes - Your Personal Note Taking App",
  description: "A simple and efficient note taking application",
  keywords: ["notes", "note taking", "productivity", "keep notes"],
  openGraph: {
    title: "Keep Notes",
    description: "A simple and efficient note taking application",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
