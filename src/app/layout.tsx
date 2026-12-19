import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Preload critical fonts using Next.js font optimization
// This eliminates render-blocking CSS imports and enables font display swap
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Fullstack Developer Portfolio | Modern Web Development",
  description: "Experienced fullstack developer specializing in React, Next.js, TypeScript, and Three.js. View my projects and get in touch for your next project.",
  keywords: ["fullstack developer", "web developer", "React", "Next.js", "TypeScript", "Three.js", "portfolio"],
  authors: [{ name: "Developer" }],
  openGraph: {
    title: "Fullstack Developer Portfolio",
    description: "Experienced fullstack developer specializing in modern web technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        {children}
      </body>
    </html>
  );
}
