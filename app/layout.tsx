import type { Metadata } from "next";
import { Cinzel, Spectral } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Ivan Ahmad Hashmi — Software & Electrical Engineering Portfolio",
  description:
    "Portfolio of Ivan Ahmad Hashmi — Electrical Engineering student building full-stack AI web applications and ESP8266 IoT hardware systems.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cinzel.variable} ${spectral.variable}`}>
      <body className="bg-wine-black text-travertine-stone font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
