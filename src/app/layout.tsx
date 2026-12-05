import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const jbmono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
});

const noto = Noto_Sans_JP({
  variable: "--font-noto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Atmosphere Tech Labo — AI-Native Product Lab",
  description:
    "Designing digital atmosphere. Engineering autonomous products. An AI-native independent tech lab in Osaka, Japan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${jbmono.variable} ${noto.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
