import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const site = "https://hush.saiff.cyou";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Hush — Modern Sushi Restaurant",
  description:
    "A twelve-seat sushi counter and izakaya in Damietta. Nigiri cut to order, binchō-tan grill, and a room built for slow evenings.",
  keywords: [
    "sushi",
    "izakaya",
    "omakase",
    "Damietta",
    "restaurant",
    "Hush",
  ],
  openGraph: {
    type: "website",
    siteName: "Hush",
    title: "Hush — Modern Sushi Restaurant",
    description:
      "Twelve seats, one binchō-tan grill, fish that lands twice a week. Reserve the counter.",
    url: site,
    images: [
      {
        url: "/img/og.jpg",
        width: 1200,
        height: 630,
        alt: "Hush — modern sushi restaurant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hush — Modern Sushi Restaurant",
    description:
      "Twelve seats, one binchō-tan grill, fish that lands twice a week.",
    images: ["/img/og.jpg"],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="bg-ink text-bone antialiased">{children}</body>
    </html>
  );
}
