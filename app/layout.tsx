import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"),

  title: {
    default: "Nouman Mukhtar | AI Automation Expert & Next.js Developer",
    template: "%s | Nouman Mukhtar",
  },

  description:
    "Official portfolio of Nouman Mukhtar — AI Automation Expert, Next.js Developer, educator, and technology professional building modern web applications and intelligent automation solutions.",

  keywords: [
    "Nouman Mukhtar",
    "Nouman Mukhtar portfolio",
    "Nouman Mukhtar developer",
    "Nouman Mukhtar AI",
    "Nouman Mukhtar AI Automation",
    "AI Automation Expert",
    "Next.js Developer",
    "Next.js Developer Pakistan",
    "TypeScript Developer",
    "Web Developer",
    "AI Automation",
    "Generative AI",
    "Full Stack Developer",
    "Portfolio",
  ],

  authors: [
    {
      name: "Nouman Mukhtar",
    },
  ],

  creator: "Nouman Mukhtar",

  publisher: "Nouman Mukhtar",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourdomain.com",
    siteName: "Nouman Mukhtar",
    title: "Nouman Mukhtar | AI Automation Expert & Next.js Developer",
    description:
      "Explore the official portfolio of Nouman Mukhtar — AI Automation Expert, Next.js Developer, educator, and technology professional.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nouman Mukhtar Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nouman Mukhtar | AI Automation Expert & Next.js Developer",
    description:
      "Official portfolio of Nouman Mukhtar — AI Automation Expert, Next.js Developer, educator, and technology professional.",
    images: ["/og-image.png"],
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}