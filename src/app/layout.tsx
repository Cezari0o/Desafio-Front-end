import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { inter } from "@/lib/fonts";
import { Header } from "@/components/layout/header";
import clsx from "clsx";
import { URLParamsFilterProvider } from "@/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BcodexHub",
  description: "Ecommerce de produtos da Bcodex",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={clsx(
          inter.className,
          "antialiased flex flex-col min-h-screen",
          "bg-[#f5f5f5] text-[#2a2a2a]"
        )}
      >
        <Header />
        <main className="flex-1">
          <URLParamsFilterProvider>{children}</URLParamsFilterProvider>
        </main>
      </body>
    </html>
  );
}
