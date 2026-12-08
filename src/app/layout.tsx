
import type { Metadata } from "next";
import {
  Inter,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Mohamed Sajid | Developer & Digital Creator",

  description:
    "Explore Mohamed Sajid's personal portfolio, projects, technical skills and creative digital experiences.",

  keywords: [
    "Mohamed Sajid",
    "Developer",
    "IT Undergraduate",
    "Sri Lanka",
    "Web Development",
    "Portfolio",
  ],

  authors: [{ name: "Mohamed Sajid" }],

  icons: {
    icon: "/branding/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
