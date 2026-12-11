import { ImageResponse } from "next/og";

export const alt = "Alexander Wells — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Google Fonts serves a TTF (which ImageResponse needs) when no browser user agent is sent
async function loadFont(family: string, weight: number) {
  const css = await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\)/)?.[1];
  if (!url) throw new Error(`Could not load ${family} font`);
  return fetch(url).then((r) => r.arrayBuffer());
}

export default async function OpengraphImage() {
  const [syne, mono] = await Promise.all([loadFont("Syne", 800), loadFont("JetBrains+Mono", 400)]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#f5ede0",
          borderLeft: "16px solid #ea5a0f",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Syne", fontSize: 128, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>
          <span style={{ color: "#1e1408" }}>Alexander</span>
          <span style={{ color: "#ea5a0f" }}>Wells.</span>
        </div>
        <div style={{ marginTop: 40, fontSize: 30, color: "#6b5a48", fontFamily: "JetBrains Mono" }}>
          {"// Software Engineer · Focused on AI & ML"}
        </div>
        <div style={{ marginTop: 16, fontSize: 26, color: "#6b5a48", fontFamily: "JetBrains Mono" }}>alexanderwells.dev</div>
      </div>
    ),
    { ...size, fonts: [
        { name: "Syne", data: syne, weight: 800, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 400, style: "normal" },
      ] }
  );
}
