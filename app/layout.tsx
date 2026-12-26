import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";

// A free typeface close to Aeonik Pro, which the design system names but which needs a paid license.
const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host",
});

const title = "Typhm | Custom Business Tools and Workflow Automation";
const description =
  "Ty Pham uses Claude and Codex to build internal tools, customer apps, automated workflows, and online stores for small businesses.";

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
  themeColor: "#fcfbf8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={hostGrotesk.variable}>
      <body>
        <a
          href="#main"
          className="sr-only z-[60] rounded-button bg-ink px-6 py-3 font-medium text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
