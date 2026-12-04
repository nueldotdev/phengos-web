import type { Metadata } from "next";
import { siteContent } from "@/src/content/site";
import { fontVariables } from "@/src/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.brand.siteUrl),
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: siteContent.brand.name,
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    images: [
      {
        url: "/logo.jpeg",
        width: 640,
        height: 640,
        alt: siteContent.brand.logoAlt,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    images: ["/logo.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white font-sans text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
