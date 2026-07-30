import type { Metadata } from "next";
import "./globals.css";
import "./red-theme.css";

export const metadata: Metadata = {
  title: "胡一丹｜AI 美术负责人",
  description: "胡一丹的 AI 美术指导、AIGC 视觉体系与项目作品集。",
  openGraph: {
    title: "HU YIDAN｜AI ART DIRECTOR",
    description: "让高质量视觉在真实生产中稳定发生",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
