import { useMemo } from "react";
import { HOME_BG_VIDEO_ID } from "@/lib/gang-data";

/** Full-bleed muted looping YouTube embed for the home hero. */
export function YoutubeBg() {
  const src = useMemo(() => {
    const params = new URLSearchParams({
      autoplay: "1",
      mute: "1",
      controls: "0",
      playsinline: "1",
      rel: "0",
      modestbranding: "1",
      loop: "1",
      playlist: HOME_BG_VIDEO_ID,
      disablekb: "1",
      iv_load_policy: "3",
      fs: "0",
      // Skip ESRB card at the start of the official trailer
      start: "8",
    });

    if (typeof window !== "undefined") {
      params.set("origin", window.location.origin);
    }

    return `https://www.youtube-nocookie.com/embed/${HOME_BG_VIDEO_ID}?${params.toString()}`;
  }, []);

  return (
    <div className="youtube-bg" aria-hidden="true">
      <iframe
        src={src}
        title="S2S background"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen={false}
        loading="eager"
        tabIndex={-1}
      />
    </div>
  );
}
