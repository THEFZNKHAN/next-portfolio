import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { person } from "@/data/profile";

export const alt = `${person.name} — ${person.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const map = await readFile(join(process.cwd(), "src/assets/og-map.jpg"), "base64");

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0a0a", position: "relative" }}>
        <img alt="" src={`data:image/jpeg;base64,${map}`} width={1200} height={630} style={{ position: "absolute", opacity: 0.55 }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: "linear-gradient(90deg, #0a0a0a 0%, rgba(10,10,10,0.75) 45%, rgba(10,10,10,0.1) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: 72,
            width: "100%",
            color: "#ededed",
          }}
        >
          <div style={{ fontSize: 24, color: "#b4b4b4", display: "flex" }}>
            {person.role} · {person.location}
          </div>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -5, lineHeight: 1, marginTop: 16 }}>
            {person.name}
          </div>
          <div style={{ fontSize: 34, color: "#b4b4b4", marginTop: 20 }}>{person.headline}</div>
        </div>
      </div>
    ),
    size,
  );
}
