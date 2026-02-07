import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Rah-e-Danesh | راه دانش — Your Path to Knowledge",
  description:
    "Discover 500+ courses for Afghan students. Tech, Business, Arts, Kankor Prep. Learn in Dari, Pashto, or English. Coursera, Udemy, Afghan Universities.",
  keywords: "Afghan courses, Kankor prep, Dari courses, Pashto courses, online education Afghanistan",
  openGraph: {
    title: "Rah-e-Danesh | راه دانش — Course Aggregator for Afghan Students",
    description: "Discover courses in Tech, Business, Arts, and Kankor Prep. Learn in your language.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${jetbrains.variable} font-sans antialiased min-h-screen bg-slate-50`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
