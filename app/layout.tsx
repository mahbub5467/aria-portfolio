import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

// Inline SVG academic monogram favicon ("AT")
const FAVICON_SVG =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="16" fill="#1B365D"/>
      <rect x="4" y="4" width="56" height="56" rx="12" fill="none" stroke="#D4A253" stroke-width="2.5"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#FAF6EE" font-family="Georgia, serif" font-weight="700" font-size="26">AT</text>
    </svg>`
  );

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF6EE" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1724" },
  ],
};

export const metadata: Metadata = {
  title: "Aria Tasnim Mridula | Assistant Teacher Portfolio",
  description:
    "Academic & Teaching Portfolio of Aria Tasnim Mridula — Assistant Teacher (Mathematics, ICT, Science & English) at Daffodil University School and College (DUSC). CSE Graduate, B.Ed. Candidate & Published Researcher.",
  keywords: [
    "Aria Tasnim Mridula",
    "Teacher Portfolio",
    "Assistant Teacher",
    "Daffodil University School and College",
    "DUSC",
    "Mathematics",
    "ICT",
    "Science",
    "English",
  ],
  icons: {
    icon: FAVICON_SVG,
    apple: FAVICON_SVG,
  },
  openGraph: {
    title: "Aria Tasnim Mridula | Assistant Teacher Portfolio",
    description:
      "Assistant Teacher (Mathematics, ICT, Science & English) at DUSC · CSE Graduate · B.Ed. Candidate · Springer & IEEE Xplore Published Researcher.",
    type: "website",
    images: [
      {
        url: "/images/aria-portrait.jpg",
        width: 800,
        height: 1000,
        alt: "Aria Tasnim Mridula — Assistant Teacher",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aria Tasnim Mridula | Assistant Teacher Portfolio",
    description:
      "Educator Portfolio — Assistant Teacher at Daffodil University School and College (DUSC).",
    images: ["/images/aria-portrait.jpg"],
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
      suppressHydrationWarning
      className={`${playfair.variable} ${jakarta.variable} ${caveat.variable}`}
    >
      <body className="parchment-canvas min-h-screen bg-[#FAF6EE] text-[#1B365D] transition-colors duration-300 dark:bg-[#0F1724] dark:text-[#F4EFE6]">
        {children}
      </body>
    </html>
  );
}