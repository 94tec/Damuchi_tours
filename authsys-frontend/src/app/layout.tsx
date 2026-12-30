import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kivana Trails & Safaris | Internal Staff Portal",
    template: "%s | Kivana Trails & Safaris Access",
  },
  description: "Secure staff access and tour management portal.",
  icons: {
    icon: "/images/kivana-logo.png",
    shortcut: "/images/kivana-logo.png",
    apple: "/images/kivana-logo.png",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1F1A",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets the phone tab bar clear the home indicator
};

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
  return (
      <html lang="en" className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans">
      {children}
      <Toaster />
      </body>
      </html>
  );
}
