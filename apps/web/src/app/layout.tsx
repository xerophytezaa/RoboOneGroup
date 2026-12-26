import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title:
    "RoboOne Indonesia Robotics Academy — Ekskul Robotik & ROBOONE CUP 2027",
  description:
    "RoboOne Indonesia Robotics Academy di Ciracas, Jakarta Timur. Penyelenggara ekstrakurikuler robotik sekolah, workshop coding, dan kompetisi nasional ROBOONE CUP 2027 di Mall Cijantung.",
  keywords: [
    "ekskul robotik Jakarta",
    "lomba robotik",
    "ROBOONE CUP 2027",
    "RoboOne Indonesia",
    "kursus robotik Jakarta Timur",
    "kompetisi robotik SD SMP SMA",
    "roboonegroup.com",
  ],
  metadataBase: new URL("https://roboonegroup.com"),
  openGraph: {
    title: "RoboOne Indonesia — ROBOONE CUP 2027",
    description:
      "Kompetisi Robotik SD/MI, SMP/MTs, SMA/MA & Umum. 29–30 Januari 2027 di Mall Cijantung, Jakarta Timur. Early Bird Rp 200.000/tim.",
    url: "https://roboonegroup.com",
    siteName: "RoboOne Indonesia",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-canvas text-carbon selection:bg-signal selection:text-white">
        <ScrollProgress />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
