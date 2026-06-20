import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JP All Power — แบตเตอรี่และพลังงานครบวงจร",
  description: "ศูนย์กลางแบตเตอรี่ EV โซลาร์ และพลังงานครบวงจรสำหรับประเทศไทย ซื้อสินค้า ส่งซ่อม ติดตามประกัน และเรียนคอร์สออนไลน์",
  keywords: ["แบตเตอรี่", "LiFePO4", "EV", "โซลาร์", "ซ่อมแบตเตอรี่", "JP All Power"],
  authors: [{ name: "JP All Power" }],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "JP All Power",
  },
  openGraph: {
    title: "JP All Power — แบตเตอรี่และพลังงานครบวงจร",
    description: "ศูนย์กลางแบตเตอรี่และพลังงานครบวงจรของประเทศไทย",
    type: "website",
    locale: "th_TH",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0066FF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Sarabun', 'Inter', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
