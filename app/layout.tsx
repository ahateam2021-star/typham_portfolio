import type { Metadata, Viewport } from "next";
import { ScrollEffects } from "@/components/ScrollEffects";
import "./globals.css";

export const metadata: Metadata = {
  title: "Typhm | Automation & Internal Systems Portfolio",
  description:
    "Automation, data processing, internal tools, and AI-assisted workflow systems for operations-heavy businesses.",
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
    <html lang="en">
      <body>
        {children}
        <ScrollEffects />
      </body>
    </html>
  );
}
