import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const headingFont = Noto_Serif_JP({
  variable: "--font-heading-jp",
  weight: ["500", "700"],
  subsets: ["latin"],
});

const bodyFont = Noto_Sans_JP({
  variable: "--font-body-jp",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "菓匠松屋 | 千葉県松戸市馬橋の和菓子店",
  description:
    "千葉県松戸市馬橋の和菓子店・菓匠松屋。素材と手仕事にこだわった、季節の上生菓子をお届けします。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="min-h-full bg-background font-body text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
