import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "本当に貯まる家計簿 | シンプルだから、本当に続く",
  description:
    "シンプルだから、本当に続く。続くから、本当に貯まる。明快な分析機能と最適な消費ペースがわかるダッシュボードで、無理なく貯蓄習慣が身につく家計簿アプリ。",
  keywords: ["家計簿", "アプリ", "貯金", "節約", "支出管理", "家計管理"],
  authors: [{ name: "佐藤博亮" }],
  openGraph: {
    title: "本当に貯まる家計簿",
    description: "シンプルだから、本当に続く。続くから、本当に貯まる。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
