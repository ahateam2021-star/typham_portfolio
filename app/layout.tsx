import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { ScrollEffects } from "@/components/ScrollEffects";
import "./globals.css";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const displayFont = Archivo({
  axes: ["wdth"],
  subsets: ["latin"],
  variable: "--font-display",
});

const title = "Typhm | AI-Assisted Business Tools and Workflow Automation";
const description =
  "Ty Pham uses AI tools such as Claude and Codex to build internal and external business tools, automate workflows, and create online stores.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
  },
  icons: {
    icon: "/assets/brand/typhm-icon-black.png",
    apple: "/assets/brand/typhm-icon-black.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-white px-5 py-3 text-sm font-bold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
        <ScrollEffects />
      </body>
    </html>
  );
}
