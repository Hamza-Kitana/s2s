import { useEffect, useState } from "react";
import { Minus, Plus, Volume2, VolumeX } from "lucide-react";
import { useSiteMedia } from "./site-media";

export function SiteMusic() {
  const { video } = useSiteMedia();
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(45);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!video) {
      setReady(false);
      return;
    }

    const markReady = () => {
      video.volume = 0.45;
      video.muted = true;
      void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      setReady(true);
    };

    if (video.readyState >= 2) markReady();
    else video.addEventListener("loadeddata", markReady, { once: true });

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    return () => {
      video.removeEventListener("loadeddata", markReady);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, [video]);

  const applyVolume = (next: number) => {
    const v = Math.max(0, Math.min(100, next));
    setVolume(v);
    if (!video) return;
    video.volume = v / 100;
    if (v === 0) {
      video.muted = true;
      setMuted(true);
    } else if (muted) {
      video.muted = false;
      setMuted(false);
      void video.play().catch(() => undefined);
    }
  };

  const toggleMute = () => {
    if (!video) return;
    if (muted) {
      if (volume === 0) {
        applyVolume(35);
      } else {
        video.volume = volume / 100;
        video.muted = false;
        setMuted(false);
        void video.play().catch(() => undefined);
      }
    } else {
      video.muted = true;
      setMuted(true);
    }
  };

  return (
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
  );
}
