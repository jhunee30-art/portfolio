import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import { artistInfo } from "@/data/works";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${artistInfo.name} — ${artistInfo.tagline}`,
    template: `%s — ${artistInfo.name}`,
  },
  description: artistInfo.bio,
  keywords: [
    "캐릭터 디자인",
    "일러스트레이터",
    "서브컬처",
    "모바일게임",
    "웹소설 표지",
    "character designer",
    "illustrator",
  ],
  openGraph: {
    type: "website",
    title: `${artistInfo.name} — ${artistInfo.tagline}`,
    description: artistInfo.bio,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable}`}>
      <body className="bg-ivory-100 text-ink antialiased">{children}</body>
    </html>
  );
}
