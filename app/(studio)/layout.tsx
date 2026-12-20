import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { site } from "@/content/site";
import "./studio.css";

// One variable font file for the whole mode; monospace uses the system stack.
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

const title = `${site.name} — Software Engineer · AI/ML · Full-Stack`;

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title,
  description: site.intro,
  applicationName: site.name,
  authors: [{ name: site.name }],
  openGraph: { type: "website", title, description: site.intro, siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description: site.intro },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0d10",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

// Applies the saved theme before first paint, so there is no flash.
const themeScript = `try{var t=localStorage.getItem("studio-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
