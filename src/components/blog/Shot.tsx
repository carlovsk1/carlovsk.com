import { Frame } from "@/components/nudge/chrome";

export default function Shot({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="post-shot">
      <Frame>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" />
      </Frame>
      {caption ? <figcaption className="hand">{caption}</figcaption> : null}
    </figure>
  );
}
