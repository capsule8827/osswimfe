import Link from "next/link";
import PlaceholderBlock from "@/components/PlaceholderBlock";
import { news } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "뉴스/공지사항",
  description: "오산시 수영연맹 공지사항 및 소식",
});

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split("-");
  return `${y}.${m}.${d}`;
}

export default function NewsPage() {
  const sorted = [...news].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <>
      <section className="relative flex h-[40vh] min-h-[300px] items-center justify-center bg-black text-white">
        <PlaceholderBlock
          label="NEWS & NOTICE"
          tone="dark"
          className="absolute inset-0 h-full w-full opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
        <div className="relative z-10 px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand-strong">News</p>
          <h1 className="mt-4 break-keep text-4xl font-black tracking-tight sm:text-6xl">뉴스/공지사항</h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
        <ul className="divide-y divide-black/10 border-y border-black/10">
          {sorted.map((item) => {
            const content = (
              <>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                    <span className="inline-block w-fit rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand-strong">
                      {item.category}
                    </span>
                    <h2 className="text-lg font-extrabold text-black transition-colors group-hover:text-brand-strong">
                      {item.title}
                    </h2>
                  </div>
                  <span className="shrink-0 text-sm text-black/40">{formatDate(item.date)}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-black/60">{item.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-black transition-colors group-hover:text-brand-strong">
                  자세히 보기
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </>
            );

            return (
              <li key={item.id} className="group py-7">
                <Link href={`/news/${item.id}`} className="block">
                  {content}
                </Link>
                {item.attachment && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {item.attachment.previewable && (
                      <a
                        href={item.attachment.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 text-sm font-bold text-black transition-colors hover:border-brand hover:text-brand-strong"
                      >
                        미리보기
                      </a>
                    )}
                    <a
                      href={item.attachment.href}
                      download
                      className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-brand-dark"
                    >
                      {item.attachment.label}
                      <span aria-hidden="true">↓</span>
                    </a>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
