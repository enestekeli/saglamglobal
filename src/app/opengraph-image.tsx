import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Marka serifi için yerel font dosyası (harici fetch yok). Dosya
 * `public/fonts/Fraunces-Light.ttf` olarak eklendiğinde başlık Fraunces ile
 * çizilir; dosya YOKSA Satori yerleşik sans-serif (Noto Sans) kullanır —
 * CSS'teki fontFamily tercihleri bu durumda hiçbir etki yapmaz.
 * Satori yalnızca TTF/OTF/WOFF okur (WOFF2 desteklenmez).
 */
const FONT_PATH = path.join(process.cwd(), "public", "fonts", "Fraunces-Light.ttf");

async function loadDisplayFont() {
  try {
    const data = await readFile(FONT_PATH);
    return [{ name: "Fraunces", data, weight: 300 as const, style: "normal" as const }];
  } catch {
    return [];
  }
}

export default async function Image() {
  const domain = site.url.replace(/^https?:\/\//, "");
  const fonts = await loadDisplayFont();
  const displayFamily = fonts.length > 0 ? "Fraunces" : "serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0b0f1a",
          color: "#f6f2eb",
          fontFamily: displayFamily,
          position: "relative",
        }}
      >
        {/* Sağ üstte altın parıltı */}
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -160,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(200,164,100,0.20) 0%, rgba(200,164,100,0.06) 40%, rgba(200,164,100,0) 68%)",
          }}
        />
        {/* Sol altta lacivert vinyet */}
        <div
          style={{
            position: "absolute",
            bottom: -320,
            left: -200,
            width: 820,
            height: 820,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(27,34,54,0.9) 0%, rgba(27,34,54,0) 65%)",
          }}
        />

        {/* Marka satırı */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 32, height: 1, background: "#c8a464" }} />
          <div
            style={{
              fontSize: 20,
              letterSpacing: 9,
              color: "#c8a464",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            SAĞLAM GLOBAL
          </div>
        </div>

        {/* Başlık */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: displayFamily,
            fontWeight: 300,
            fontSize: 86,
            lineHeight: 1.04,
            letterSpacing: -2.5,
          }}
        >
          <div style={{ display: "flex" }}>Dünya sizi bekliyor.</div>
          <div style={{ display: "flex", color: "#c8a464" }}>Yolu biz açıyoruz.</div>
        </div>

        {/* Alt satır */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(246,242,235,0.16)",
            paddingTop: 26,
            fontFamily: "sans-serif",
            fontSize: 22,
            color: "rgba(246,242,235,0.58)",
          }}
        >
          <div style={{ display: "flex" }}>{site.tagline}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 6, height: 6, borderRadius: 9999, background: "#c8a464" }} />
            <div style={{ display: "flex" }}>{domain}</div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length > 0 ? fonts : undefined },
  );
}
