import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { LOGOS } from "@/lib/images";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | 부산·경남 철거 전문`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  keywords: [...SITE.keywords],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | 부산·경남 철거 전문`,
    description: SITE.description,
    images: [{ url: LOGOS.main, width: 1200, height: 630, alt: SITE.name }],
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
              address: { "@type": "PostalAddress", addressLocality: "부산광역시", addressCountry: "KR" },
              areaServed: ["부산광역시", "경상남도"],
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
