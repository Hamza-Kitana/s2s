import { useMemo } from "react";

type StreamEmbedProps = {
  platform: string;
  channel?: string;
  previewVideoId?: string;
  title: string;
};

function buildEmbedSrc(
  platform: string,
  channel: string | undefined,
  previewVideoId: string | undefined,
  host: string,
) {
  const p = platform.toLowerCase();
  const ch = channel?.trim() || undefined;
  const preview = previewVideoId?.trim() || undefined;

  if (p === "twitch" && ch) {
    const parents = Array.from(new Set([host, "localhost", "127.0.0.1"])).join("&parent=");
    return `https://player.twitch.tv/?channel=${encodeURIComponent(ch)}&parent=${parents}&muted=true&autoplay=true`;
  }

  if (p === "kick" && ch) {
    return `https://player.kick.com/${encodeURIComponent(ch)}`;
  }

  if (p === "youtube" && ch) {
    // channel can be a live video id or channel live endpoint
    if (ch.startsWith("UC")) {
      return `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(ch)}&autoplay=1&mute=1&playsinline=1`;
    }
    return `https://www.youtube.com/embed/${encodeURIComponent(ch)}?autoplay=1&mute=1&playsinline=1&rel=0`;
  }

  if (preview) {
    return `https://www.youtube.com/embed/${preview}?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${preview}`;
  }

  return null;
}

/** In-card live player for Kick / Twitch / YouTube (TikTok falls back to preview video). */
export function StreamEmbed({ platform, channel, previewVideoId, title }: StreamEmbedProps) {
  const src = useMemo(() => {
    const host = typeof window !== "undefined" ? window.location.hostname : "localhost";
    return buildEmbedSrc(platform, channel, previewVideoId, host);
  }, [platform, channel, previewVideoId]);

  if (!src) return null;

  return (
    <iframe
      src={src}
      title={`بث ${title}`}
      className="absolute inset-0 h-full w-full border-0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
