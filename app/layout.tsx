import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "朝の5分判断 | KOKUMA CEO Cockpit",
  description:
    "AI駆動の小さな会社を朝5分で確認・判断するための Morning Decision Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
