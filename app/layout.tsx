import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "たびアシスト | みんなにやさしい京都案内",
  description: "車椅子ユーザーと海外旅行者のためのアクセシブルな経路案内",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
