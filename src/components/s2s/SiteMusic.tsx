import { useEffect, useRef, useState } from "react";
import { Minus, Plus, Volume2, VolumeX } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSiteMedia } from "./site-media";
import { useBoot } from "./boot";

export function SiteMusic() {
  const { video } = useSiteMedia();
  const { booting } = useBoot();
  const { t } = useI18n();
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(45);
  const [playing, setPlaying] = useState(false);
  const wantSoundRef = useRef(true);
  const volumeRef = useRef(45);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    if (!video) {
      setReady(false);
      return;
    }

    let cancelled = false;

    const enableSound = async () => {
      if (!video || cancelled || !wantSoundRef.current) return false;
      video.volume = Math.max(0.01, volumeRef.current / 100);
      video.muted = false;
      try {
        await video.play();
        if (cancelled) return false;
        setMuted(false);
        setPlaying(true);
        return true;
      } catch {
        video.muted = true;
        void video.play().catch(() => undefined);
        if (!cancelled) setMuted(true);
        return false;
      }
    };

    const startMuted = () => {
      video.muted = true;
      void video
        .play()
        .then(() => {
          if (!cancelled) setPlaying(true);
        })
        .catch(() => {
          if (!cancelled) setPlaying(false);
        });
    };

    const start = async () => {
      video.volume = volumeRef.current / 100;
      const ok = await enableSound();
      if (!ok) startMuted();
      if (!cancelled) setReady(true);
    };

    if (video.readyState >= 2) void start();
    else {
      const onLoaded = () => void start();
      video.addEventListener("loadeddata", onLoaded, { once: true });
    }

    const unlockOnGesture = () => {
      if (!wantSoundRef.current) return;
      void enableSound().then((ok) => {
        if (!ok) return;
        window.removeEventListener("pointerdown", unlockOnGesture);
        window.removeEventListener("keydown", unlockOnGesture);
        window.removeEventListener("touchstart", unlockOnGesture);
      });
    };

    window.addEventListener("pointerdown", unlockOnGesture, { passive: true });
    window.addEventListener("keydown", unlockOnGesture);
    window.addEventListener("touchstart", unlockOnGesture, { passive: true });

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    return () => {
      cancelled = true;
      window.removeEventListener("pointerdown", unlockOnGesture);
      window.removeEventListener("keydown", unlockOnGesture);
      window.removeEventListener("touchstart", unlockOnGesture);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, [video]);

  useEffect(() => {
    if (booting || !video || !ready || !wantSoundRef.current) return;
    video.volume = volumeRef.current / 100;
    video.muted = false;
    void video
      .play()
      .then(() => {
        setMuted(false);
        setPlaying(true);
      })
      .catch(() => {
        video.muted = true;
        setMuted(true);
      });
  }, [booting, video, ready]);

  const applyVolume = (next: number) => {
    const v = Math.max(0, Math.min(100, next));
    setVolume(v);
    volumeRef.current = v;
    if (!video) return;
    video.volume = v / 100;
    if (v === 0) {
      wantSoundRef.current = false;
      video.muted = true;
      setMuted(true);
    } else {
      wantSoundRef.current = true;
      video.muted = false;
      setMuted(false);
      void video.play().catch(() => undefined);
    }
  };

  const toggleMute = () => {
    if (!video) return;
    if (muted) {
      wantSoundRef.current = true;
      if (volume === 0) {
        applyVolume(35);
      } else {
        video.volume = volume / 100;
        video.muted = false;
        setMuted(false);
        void video.play().catch(() => undefined);
      }
    } else {
      wantSoundRef.current = false;
      video.muted = true;
      setMuted(true);
    }
  };

  return (
    <div className="music-dock fixed bottom-5 start-5 z-[80] md:bottom-6 md:start-6">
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
          aria-label={muted ? t("music_unmute") : t("music_mute")}
          title={muted ? t("music_unmute") : t("music_mute")}
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>

        <button
          type="button"
          onClick={() => applyVolume(volume - 10)}
          disabled={!ready}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 transition hover:bg-white/20 disabled:opacity-40"
          aria-label={t("music_vol_down")}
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
          aria-label={t("music_volume")}
        />

        <button
          type="button"
          onClick={() => applyVolume(volume + 10)}
          disabled={!ready}
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 transition hover:bg-white/20 disabled:opacity-40"
          aria-label={t("music_vol_up")}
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
