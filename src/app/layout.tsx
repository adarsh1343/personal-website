import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/content/site";
import { Providers } from "@/components/providers";
import { Backdrop } from "@/components/layout/backdrop";
import { CursorTrail } from "@/components/effects/cursor-trail";
import "./globals.css";

// Geist for reading and interface, Geist Mono for labels and figures,
// Instrument Serif (italic) for the few personal, editorial accents.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: `${site.name} · Software developer`,
  description: site.description,
  openGraph: {
    type: "website",
    title: `${site.name} · Software developer`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e6e4df" },
    { media: "(prefers-color-scheme: dark)", color: "#17181b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Without JavaScript, show the windows' content as ordinary page sections. */}
        <noscript dangerouslySetInnerHTML={{ __html: "<style>.nojs-content{display:block}</style>" }} />
      </head>
      <body>
        <Backdrop />
        <CursorTrail />
        <a
          href="#main"
          className="sr-only rounded-full bg-fg px-4 py-2 text-callout font-medium text-[var(--solid)] focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
        {/* Real-visitor performance (Core Web Vitals), reported to Vercel. Inert outside Vercel. */}
        <SpeedInsights />
      </body>
    </html>
  );
}
