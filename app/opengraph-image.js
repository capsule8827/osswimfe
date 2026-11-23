import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadKoreanFont(text) {
  const cssRes = await fetch(
    `https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@900&text=${encodeURIComponent(text)}`,
    { headers: { "User-Agent": "Mozilla/5.0" } },
  );
  const css = await cssRes.text();
  const match = css.match(/src: url\(([^)]+)\)/);
  if (!match) return null;

  const fontRes = await fetch(match[1]);
  if (!fontRes.ok) return null;
  return fontRes.arrayBuffer();
}

export default async function OpengraphImage() {
  const title = "오산시 수영연맹";
  const subtitle = "OSAN CITY SWIMMING FEDERATION";

  let koreanFont = null;
  try {
    koreanFont = await loadKoreanFont(title);
  } catch {
    koreanFont = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#000000",
          backgroundImage: "linear-gradient(135deg, #000000 0%, #1a1a1a 60%, #000000 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 6,
            color: "#FF8FAE",
            marginBottom: 28,
          }}
        >
          {subtitle}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: koreanFont ? 112 : 88,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: -2,
          }}
        >
          {koreanFont ? title : "OSAN SWIMMING FEDERATION"}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            width: 120,
            height: 8,
            borderRadius: 4,
            backgroundColor: "#FFB6C8",
          }}
        />
      </div>
    ),
    {
      ...size,
      fonts: koreanFont
        ? [{ name: "Noto Sans KR", data: koreanFont, weight: 900, style: "normal" }]
        : [],
    },
  );
}
