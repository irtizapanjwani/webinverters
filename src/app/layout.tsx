import type { Metadata } from "next";
import localFont from "next/font/local";
/* Fonts are self-hosted from src/fonts (see the README there): Google Fonts
   now serves some families from URLs that next/font/google can't load. */
import "./globals.css";
import LeadPopup from "./components/LeadPopup";

// Brand display face — every main heading.
const unbounded = localFont({
  variable: "--font-unbounded",
  src: "../fonts/Unbounded-latin.woff2",
  weight: "500 800",
  display: "swap",
});

// Brand text face — body copy, navigation, buttons, labels and forms.
const geist = localFont({
  variable: "--font-geist",
  src: "../fonts/Geist-latin.woff2",
  weight: "400 800",
  display: "swap",
});

// Reserved for technical and metadata text, e.g. step numbering.
const geistMono = localFont({
  variable: "--font-geist-mono",
  src: "../fonts/GeistMono-latin.woff2",
  weight: "400 600",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Web Inventers — Digital Solutions That Move Business Forward",
  description:
    "Web Inventers is a full-service digital agency helping ambitious brands build, grow, and stand out in the digital world.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg font-body text-ink">
        {children}
        <LeadPopup />
      </body>
    </html>
  );
}
