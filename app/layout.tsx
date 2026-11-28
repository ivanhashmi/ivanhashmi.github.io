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
  title: "Ivan Hashmi — Software Engineer & Web Developer",
  description:
    "Roman Colosseum themed developer portfolio of Ivan Hashmi. Every project laid stone by stone.",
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
