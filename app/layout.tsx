import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const TITLE = "Farhan Ali Ramadhan — Full-stack Software Engineer";
const DESCRIPTION =
  "Full-stack Software Engineer in Jakarta with 5+ years shipping production web platforms in B2B SaaS, HRIS and event tech, with AI at the core.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aliramdhan.github.io"),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Farhan Ali Ramadhan",
  authors: [{ name: "Farhan Ali Ramadhan", url: "https://aliramdhan.github.io" }],
  creator: "Farhan Ali Ramadhan",
  icons: {
    icon: [
      { url: "/favicon/favicon-32x32.png?1", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-16x16.png?1", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/favicon/apple-touch-icon.png?1", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/favicon/site.webmanifest?1",
  openGraph: {
    type: "website",
    siteName: "Farhan Ali Ramadhan",
    url: "https://aliramdhan.github.io",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/favicon/og-image.png?1",
        width: 400,
        height: 400,
        alt: "Farhan Ali Ramadhan logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/favicon/og-image.png?1"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
    { media: "(prefers-color-scheme: light)", color: "#fcfcfc" },
  ],
};

// Applies the saved theme before first paint (no light/dark flash).
// Also skips the boot screen for visitors who already saw it this session.
const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t==="cosmic"||t==="nebula")d.setAttribute("data-theme",t)}catch(e){}try{if(sessionStorage.getItem("booted"))d.setAttribute("data-booted","")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="nebula"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="btn btn-primary btn-sm fixed top-3 left-3 z-[100] -translate-y-20 focus:translate-y-0 transition-transform"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
