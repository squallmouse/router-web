import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Router - AI智能路由工具",
  description: "让AI路由更智能，自动选择最优LLM模型，降本增效",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
