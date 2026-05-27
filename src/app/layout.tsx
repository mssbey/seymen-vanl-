import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#00C2A8",
};

export const metadata: Metadata = {
  title: "Seymen Vanlı | Dil ve Konuşma Terapisti - İnegöl, Bursa",
  description:
    "Dil ve Konuşma Terapisti Seymen Vanlı. Çocuklar ve yetişkinler için bilimsel temelli, bireyselleştirilmiş terapi hizmetleri. Online ve yüz yüze terapi. İnegöl, Bursa.",
  keywords: [
    "dil ve konuşma terapisti",
    "konuşma terapisi",
    "dil terapisi",
    "kekemelik tedavisi",
    "artikülasyon bozukluğu",
    "İnegöl",
    "Bursa",
    "Seymen Vanlı",
    "online terapi",
    "çocuk terapisi",
    "yetişkin terapisi",
    "afazi",
    "apraksi",
  ],
  authors: [{ name: "Seymen Vanlı" }],
  openGraph: {
    title: "Seymen Vanlı | Dil ve Konuşma Terapisti",
    description:
      "Çocuklar ve yetişkinler için bilimsel temelli, bireyselleştirilmiş terapi hizmetleri.",
    type: "website",
    locale: "tr_TR",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/LOGO.png",
    shortcut: "/LOGO.png",
    apple: "/LOGO.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
