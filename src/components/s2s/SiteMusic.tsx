import { useEffect, useRef, useState } from "react";
import { Minus, Plus, Volume2, VolumeX } from "lucide-react";
import { SITE_MUSIC_ID } from "@/lib/gang-data";

type YtPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (n: number) => void;
  getVolume: () => number;
  destroy: () => void;
};

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          videoId: string;
          width?: number | string;
          height?: number | string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (e: { target: YtPlayer }) => void;
            onStateChange?: (e: { data: number }) => void;
          };
        },
      ) => YtPlayer;
      PlayerState?: { PLAYING: number; ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

function loadYoutubeApi() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();

  return new Promise<void>((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };

    if (!document.getElementById("youtube-iframe-api")) {
      const tag = document.createElement("script");
      tag.id = "youtube-iframe-api";
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
  });
}

export function SiteMusic() {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YtPlayer | null>(null);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(45);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const setup = async () => {
      await loadYoutubeApi();
      if (cancelled || !hostRef.current || !window.YT?.Player) return;

      playerRef.current = new window.YT.Player(hostRef.current, {
        videoId: SITE_MUSIC_ID,
        width: 0,
        height: 0,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          loop: 1,
          playlist: SITE_MUSIC_ID,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          fs: 0,
          disablekb: 1,
          iv_load_policy: 3,
        },
        events: {
          onReady: (e) => {
            if (cancelled) return;
            e.target.setVolume(45);
            e.target.mute();
            e.target.playVideo();
            setReady(true);
            setPlaying(true);
          },
          onStateChange: (e) => {
            const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
            const endedState = window.YT?.PlayerState?.ENDED ?? 0;
            if (e.data === playingState) setPlaying(true);
            if (e.data === endedState) playerRef.current?.playVideo();
          },
        },
      });
    };

    void setup();

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
  }, []);

  const applyVolume = (next: number) => {
    const v = Math.max(0, Math.min(100, next));
    setVolume(v);
    const player = playerRef.current;
    if (!player) return;
    player.setVolume(v);
    if (v === 0) {
      player.mute();
      setMuted(true);
    } else if (muted) {
      player.unMute();
      setMuted(false);
    }
  };

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player) return;
    if (muted) {
      player.unMute();
      if (volume === 0) {
        applyVolume(35);
      } else {
        player.setVolume(volume);
      }
      setMuted(false);
      player.playVideo();
    } else {
      player.mute();
      setMuted(true);
    }
  };

  return (
    <>
      <div className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0" aria-hidden>
        <div ref={hostRef} />
      </div>

      <div className="music-dock fixed bottom-5 left-5 z-[80] md:bottom-6 md:left-6">
        <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-black/55 px-3 py-2 text-white shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <div className={`music-eq ${playing && !muted ? "is-on" : ""}`} aria-hidden>
            <span />
            <span />
            <span />
          </div>

          <button
            type="button"
            onClick={toggleMute}
            disabled={!ready}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition hover:bg-white/20 disabled:opacity-40"
            aria-label={muted ? "تشغيل الصوت" : "كتم الصوت"}
            title={muted ? "تشغيل الصوت" : "كتم الصوت"}
          >
            {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => applyVolume(volume - 10)}
            disabled={!ready}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 transition hover:bg-white/20 disabled:opacity-40"
            aria-label="تخفيض الصوت"
          >
            <Minus className="h-4 w-4" />
          </button>

          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={muted ? 0 : volume}
            disabled={!ready}
            onChange={(e) => applyVolume(Number(e.target.value))}
            className="music-slider w-24 sm:w-32"
            aria-label="مستوى الصوت"
          />

          <button
            type="button"
            onClick={() => applyVolume(volume + 10)}
            disabled={!ready}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 transition hover:bg-white/20 disabled:opacity-40"
            aria-label="رفع الصوت"
          >
            <Plus className="h-4 w-4" />
          </button>

          <span className="hidden min-w-8 text-center text-xs tabular-nums text-white/70 sm:inline">
            {muted ? 0 : volume}
          </span>
        </div>
      </div>
    </>
  );
}
