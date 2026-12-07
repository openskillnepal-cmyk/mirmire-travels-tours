import type { Metadata } from "next";
import { DM_Serif_Display, Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

/**
 * Font strategy:
 *  - Display: DM Serif Display (400)   -> --font-display-family
 *  - Latin UI: Inter (400/500/600/700)   -> --font-sans-family
 *  - Nepali: Noto Sans Devanagari     -> --font-nepali-family
 * All use display: "swap" for fast first paint.
 */
const displayFont = DM_Serif_Display({
  variable: "--font-display-family",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const sansFont = Inter({
  variable: "--font-sans-family",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const nepaliFont = Noto_Sans_Devanagari({
  variable: "--font-nepali-family",
  weight: ["400", "500", "600", "700"],
  subsets: ["devanagari", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mirmire Travels and Tours",
    template: "%s | Mirmire Travels and Tours",
  },
  description: "Bilingual website prototype for Mirmire Travels and Tours - public transport, vehicle rental and tour packages in Eastern Nepal.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${displayFont.variable} ${sansFont.variable} ${nepaliFont.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
