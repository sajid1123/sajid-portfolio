
import type { Metadata } from "next";

import {
  Inter,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme-provider";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

import BackgroundEffects from "@/components/effects/background-effects";
import ScrollProgress from "@/components/effects/scroll-progress";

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
  title: {
    default:
      "Mohamed Sajid | Developer & Digital Creator",
    template: "%s | Mohamed Sajid",
  },

  description:
    "Explore Mohamed Sajid's personal portfolio, technical skills, projects and creative digital experiences.",

  keywords: [
    "Mohamed Sajid",
    "Developer",
    "IT Undergraduate",
    "Sri Lanka",
    "Web Development",
    "Digital Creator",
    "Portfolio",
  ],

  authors: [
    {
      name: "Mohamed Sajid",
    },
  ],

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
    <html lang="en" suppressHydrationWarning>

      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          storageKey="sajid-portfolio-theme"
        >
          {/* Keyboard accessibility */}
          <a
            href="#main-content"
            className="fixed left-4 top-4 z-[110] -translate-y-[200%] rounded-lg bg-violet-700 px-5 py-3 text-white focus:translate-y-0"
          >
            Skip to main content
          </a>

          <BackgroundEffects />

          <ScrollProgress />

          <Navbar />

          <div className="relative z-10">
            {children}

            <Footer />
          </div>

        </ThemeProvider>
      </body>

    </html>
  );
}
