import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PLR Drive - Premium PLR Content for Modern Entrepreneurs",
  description:
    "Ready-to-rebrand digital products that save you time. Quality PLR content with full resell rights.",
  keywords: ["PLR", "private label rights", "digital products", "ebooks", "templates"],
  metadataBase: new URL("https://plrdrive.com"),
  openGraph: {
    title: "PLR Drive - Premium PLR Content for Modern Entrepreneurs",
    description:
      "Ready-to-rebrand digital products that save you time. Quality PLR content with full resell rights.",
    url: "https://plrdrive.com",
    siteName: "PLR Drive",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "PLR Drive - Premium PLR Content",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PLR Drive - Premium PLR Content for Modern Entrepreneurs",
    description:
      "Ready-to-rebrand digital products that save you time. Quality PLR content with full resell rights.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
