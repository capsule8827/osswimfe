import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_TITLE, pageMetadata } from "@/lib/seo";

const SITE_URL = "https://osswimfe.vercel.app";
const SITE_DESCRIPTION = "오산시 수영연맹 공식 홈페이지 - 대회일정, 경기결과, 공지사항, 연맹소개";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION }),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_TITLE}`,
  },
  verification: {
    google: "5LrCKcM0MKq2tdeKzzPEJDseZHonW-jKN0S2dXBizsk",
  },
  other: {
    "naver-site-verification": "8e6fd78fbf19622f9aa7705a73a1610324b089cf",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko" className="h-full antialiased" data-scroll-behavior="smooth">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
