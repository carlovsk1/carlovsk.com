import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { loadArchivoBlack } from "@/lib/og-font";
import { getPost, getPosts } from "@/lib/posts";

export const alt = "A post on the Carlovsk blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#111212";
const BLUE = "#0099ff";
const GRID = "rgba(17, 18, 18, 0.07)";
const PAD = 64;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

function Handle({ x, y }: { x: "left" | "right"; y: "top" | "bottom" }) {
  return (
    <div
      style={{
        position: "absolute",
        [x]: -7,
        [y]: -7,
        width: 12,
        height: 12,
        display: "flex",
        background: "#fff",
        border: `2px solid ${BLUE}`,
      }}
    />
  );
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const font = await loadArchivoBlack();

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#fff" }}>
        {/* The canvas grid the site is laid out on. */}
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={`v${i}`}
            style={{ position: "absolute", top: 0, left: i * 100, width: 1, height: size.height, background: GRID }}
          />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <div
            key={`h${i}`}
            style={{ position: "absolute", left: 0, top: i * 100, width: size.width, height: 1, background: GRID }}
          />
        ))}

        <div
          style={{
            position: "absolute",
            top: PAD,
            left: PAD,
            width: size.width - PAD * 2,
            height: size.height - PAD * 2,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 48,
            background: post.tint,
            border: `2px solid ${BLUE}`,
          }}
        >
          <Handle x="left" y="top" />
          <Handle x="right" y="top" />
          <Handle x="left" y="bottom" />
          <Handle x="right" y="bottom" />

          <div style={{ display: "flex", fontSize: 24, letterSpacing: 3, textTransform: "uppercase", color: INK }}>
            {post.project}
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: font ? "Archivo Black" : undefined,
              fontSize: post.title.length > 48 ? 58 : 76,
              lineHeight: 1.02,
              letterSpacing: -1,
              textTransform: "uppercase",
              color: INK,
            }}
          >
            {post.title}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: INK }}>carlovsk.com/blog</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Archivo Black", data: font, style: "normal", weight: 400 }] : undefined,
    },
  );
}
