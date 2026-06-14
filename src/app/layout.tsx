import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PwaRegister } from "@/components/PwaRegister";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ChordBook",
  description: "PWA local-first untuk mencatat chord angka lagu pribadi.",
  applicationName: "ChordBook",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "ChordBook" },
};

export const viewport: Viewport = {
  themeColor: "#111827",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <ThemeProvider />
        <PwaRegister />
        <main className="mx-auto min-h-dvh w-full max-w-3xl px-4 py-5 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
