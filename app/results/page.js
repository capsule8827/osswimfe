import PlaceholderBlock from "@/components/PlaceholderBlock";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "경기결과",
  description: "오산시 수영연맹 대회 경기결과 및 종합점수 안내",
});

const RESULT_SECTIONS = [
  {
    title: "2026 오산시수영연맹회장배 전국마스터즈수영대회",
    items: [
      {
        title: "성인부 경기결과",
        href: "/docs/2026%EC%98%A4%EC%82%B0%EC%88%98%EC%98%81%EC%97%B0%EB%A7%B9%ED%9A%8C%EC%9E%A5%EB%B0%B0_%EC%84%B1%EC%9D%B8%EB%B6%80_%EA%B2%BD%EA%B8%B0%EA%B2%B0%EA%B3%BC.pdf",
      },
      {
        title: "학생부 경기결과",
        href: "/docs/2026%EC%98%A4%EC%82%B0%EC%88%98%EC%98%81%EC%97%B0%EB%A7%B9%ED%9A%8C%EC%9E%A5%EB%B0%B0_%ED%95%99%EC%83%9D%EB%B6%80_%EA%B2%BD%EA%B8%B0%EA%B2%B0%EA%B3%BC.pdf",
      },
    ],
  },
  {
    title: "2025 오산시수영연맹회장배 전국마스터즈수영대회",
    items: [
      {
        title: "학생부 경기결과",
        href: "/docs/results-student-final.pdf",
      },
      {
        title: "학생부 종합점수",
        href: "/docs/results-student-score.pdf",
      },
      {
        title: "성인부 경기결과",
        href: "/docs/results-adult-final.pdf",
      },
      {
        title: "성인부 종합점수",
        href: "/docs/results-adult-score.pdf",
      },
      {
        title: "대회신기록표",
        href: "/results/records-table.pdf",
      },
    ],
  },
];

export default function ResultsPage() {
  return (
    <>
      <section className="relative flex h-[40vh] min-h-[300px] items-center justify-center bg-black text-white">
        <PlaceholderBlock
          label="RESULTS"
          tone="dark"
          className="absolute inset-0 h-full w-full opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
        <div className="relative z-10 px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand-strong">Results</p>
          <h1 className="mt-4 break-keep text-4xl font-black tracking-tight sm:text-6xl">경기결과</h1>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <p className="text-sm text-black/50">대회가 종료된 후 경기결과 및 종합점수를 PDF로 제공합니다.</p>

        <div className="mt-8 space-y-16">
          {RESULT_SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="break-keep text-2xl font-black tracking-tight text-black">
                {section.title}
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {section.items.map((item) => (
                  <div
                    key={item.href}
                    className="flex flex-col justify-between gap-5 rounded-2xl border border-black/10 p-6 transition-colors hover:border-brand"
                  >
                    <h3 className="break-keep text-lg font-extrabold leading-snug text-black">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 text-sm font-bold text-black transition-colors hover:border-brand hover:text-brand-strong"
                      >
                        미리보기
                      </a>
                      <a
                        href={item.href}
                        download
                        className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-brand-dark"
                      >
                        다운로드 (PDF)
                        <span aria-hidden="true">↓</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
