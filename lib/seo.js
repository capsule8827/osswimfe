// Next.js metadata는 페이지가 자체 openGraph/twitter 객체를 선언하면
// 부모(layout)의 images/siteName 등 필드를 깊은 병합 없이 덮어써버린다.
// 그래서 모든 페이지가 같은 값을 명시적으로 들고 가도록 공용 헬퍼로 묶는다.
export const SITE_TITLE = "오산시 수영연맹";
const OG_IMAGES = [{ url: "/opengraph-image", width: 1200, height: 630 }];

export function pageMetadata({ title, description }) {
  return {
    title,
    description,
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE_TITLE,
      title,
      description,
      images: OG_IMAGES,
    },
    twitter: { card: "summary_large_image", title, description, images: OG_IMAGES },
  };
}
