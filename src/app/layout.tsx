import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { faviconUrl } from "@/lib/favicon";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Providers } from "@/components/providers";
import "./globals.css";

const brandIcon = faviconUrl("/apple-touch-icon.png");

const ogImage = {
  url: brandIcon,
  width: 180,
  height: 180,
  alt: SITE.name,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  icons: {
    icon: [
      { url: faviconUrl("/favicon.ico"), sizes: "any" },
      { url: faviconUrl("/favicon-16x16.png"), sizes: "16x16", type: "image/png" },
      { url: faviconUrl("/favicon-32x32.png"), sizes: "32x32", type: "image/png" },
    ],
    shortcut: [faviconUrl("/favicon.ico")],
    apple: [{ url: faviconUrl("/apple-touch-icon.png"), sizes: "180x180", type: "image/png" }],
  },
  manifest: faviconUrl("/site.webmanifest"),
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary",
    title: SITE.title,
    description: SITE.description,
    images: [brandIcon],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE.url },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: SITE.name,
              description: SITE.description,
              url: SITE.url,
              telephone: SITE.phone,
              address: {
                "@type": "PostalAddress",
                streetAddress: SITE.address,
                addressLocality: "연제구",
                addressRegion: "부산광역시",
                addressCountry: "KR",
              },
              areaServed: ["부산광역시", "경상남도"],
              image: `${SITE.url}${brandIcon}`,
            }),
          }}
        />
      </head>
      <body>
        <Providers>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingCTA />
        </Providers>
      </body>
    </html>
  );
}
