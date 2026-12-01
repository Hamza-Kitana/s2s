import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GALLERY } from "@/lib/gang-data";
import { meta } from "@/components/s2s/Page";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/gallery")({
  head: () => meta("المعرض — S2S", "معرض صور عصابة S2S."),
  component: Gallery,
});

const LAYOUT = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-2 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-2 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-2 lg:row-span-1",
] as const;

function Gallery() {
  const { t, lang } = useI18n();
  const [active, setActive] = useState<number | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, on: false });
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  useEffect(() => {
    if (active === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") {
        setActive((i) => (i === null ? i : (i + (lang === "ar" ? -1 : 1) + GALLERY.length) % GALLERY.length));
      }
      if (e.key === "ArrowLeft") {
        setActive((i) => (i === null ? i : (i + (lang === "ar" ? 1 : -1) + GALLERY.length) % GALLERY.length));
      }
    };

    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [active, lang]);

  const featured = GALLERY[0];
  const current = active === null ? null : GALLERY[active];
  const go = (dir: 1 | -1) => {
    setActive((i) => {
      if (i === null) return i;
      const step = lang === "ar" ? -dir : dir;
      return (i + step + GALLERY.length) % GALLERY.length;
    });
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-transparent pb-28">
      {/* Cinematic hero */}
      <section ref={heroRef} className="relative h-[78dvh] min-h-[520px] w-full overflow-hidden">
        <motion.div style={{ y: heroY, scale: heroScale, opacity: heroOpacity }} className="absolute inset-0">
          <img
            src={featured.src}
            alt={featured.alt}
            className="h-full w-full object-cover object-center grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-linear-to-t from-background via-background/55 to-black/30" />
          <div className="absolute inset-0 bg-linear-to-r from-background/70 via-transparent to-background/40" />
          <div className="scanlines absolute inset-0 opacity-30" />
        </motion.div>

        <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-background/80 to-transparent" />

        <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-14 sm:px-8 lg:px-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mb-3 text-[11px] tracking-[0.7em] text-white/55"
          >
            SOUTH · FILM REEL
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="glitch font-display text-7xl leading-none tracking-wide text-white md:text-9xl"
            data-text={t("gallery_title")}
          >
            {t("gallery_title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-4 max-w-md text-base text-white/70 md:text-lg"
          >
            {t("gallery_sub")}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 h-px origin-start bg-linear-to-r from-white via-white/40 to-transparent"
          />

          <div className="mt-5 flex items-center gap-4 text-[11px] tracking-[0.35em] text-white/45">
            <span>{String(GALLERY.length).padStart(2, "0")} FRAMES</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span>S2S ARCHIVE</span>
          </div>
        </div>
      </section>

      {/* Horizontal film strip */}
      <section className="relative border-y border-white/10 bg-black/40 py-5 backdrop-blur-sm">
        <div className="mb-3 flex items-center justify-between px-5 sm:px-8 lg:px-12">
          <p className="font-display text-2xl tracking-[0.35em] text-foreground">REEL</p>
          <p className="text-[10px] tracking-[0.4em] text-muted-foreground">SCROLL · WATCH · REMEMBER</p>
        </div>
        <div className="gallery-reel flex gap-3 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-12">
          {GALLERY.map((img, i) => (
            <button
              key={`reel-${img.src}`}
              type="button"
              onClick={() => setActive(i)}
              className="group relative h-36 w-56 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:h-44 sm:w-72"
              aria-label={t("gallery_open")}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-110 group-hover:grayscale-0"
              />
              <span className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
              <span className="absolute bottom-2 start-2 font-display text-3xl text-white/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-[repeating-linear-gradient(90deg,transparent_0_10px,rgba(255,255,255,0.18)_10px_14px)] opacity-60" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-[repeating-linear-gradient(90deg,transparent_0_10px,rgba(255,255,255,0.18)_10px_14px)] opacity-60" />
            </button>
          ))}
        </div>
      </section>

      {/* Mosaic wall */}
      <section className="relative px-4 pt-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-[0.55em] text-muted-foreground">THE WALL</p>
            <h2 className="mt-1 font-display text-5xl tracking-wide text-foreground md:text-6xl">FRAMES</h2>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground">{t("gallery_sub")}</p>
        </div>

        <div
          className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-3 md:gap-4 lg:auto-rows-[240px] lg:grid-cols-4"
          onMouseLeave={() => setCursor((c) => ({ ...c, on: false }))}
        >
          {GALLERY.map((img, i) => (
            <motion.button
              key={img.src}
              type="button"
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: Math.min(i * 0.04, 0.35), duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActive(i)}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setCursor({
                  x: e.clientX - r.left,
                  y: e.clientY - r.top,
                  on: true,
                });
              }}
              className={`gallery-tile group relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-card/20 text-start ${LAYOUT[i % LAYOUT.length]}`}
              aria-label={t("gallery_open")}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover grayscale contrast-110 transition duration-[900ms] ease-out group-hover:scale-110 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent opacity-80 transition group-hover:opacity-55" />
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="absolute inset-3 rounded-[1rem] border border-white/25" />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3 sm:p-4">
                <span className="font-display text-4xl leading-none text-white/90 sm:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="translate-y-2 text-[10px] tracking-[0.35em] text-white/0 transition duration-500 group-hover:translate-y-0 group-hover:text-white/70">
                  OPEN
                </span>
              </div>
              <span
                className="pointer-events-none absolute h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 opacity-0 blur-2xl transition group-hover:opacity-100"
                style={{ left: cursor.x, top: cursor.y }}
              />
            </motion.button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {current && active !== null && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
          >
            <motion.button
              type="button"
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              aria-label={t("gallery_close")}
            />

            <div className="scanlines pointer-events-none absolute inset-0 z-[1] opacity-20" />

            <button
              type="button"
              className="absolute end-4 top-4 z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/5 text-white transition hover:bg-white/15"
              onClick={() => setActive(null)}
              aria-label={t("gallery_close")}
            >
              <X className="h-5 w-5" />
            </button>

            <div className="absolute start-4 top-4 z-20 font-display text-5xl text-white/80 md:start-8 md:text-7xl">
              {String(active + 1).padStart(2, "0")}
              <span className="ms-2 text-2xl text-white/35 md:text-3xl">/ {String(GALLERY.length).padStart(2, "0")}</span>
            </div>

            <button
              type="button"
              className="absolute start-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/20 bg-white/5 text-white transition hover:bg-white/15 md:start-6"
              onClick={() => go(-1)}
              aria-label={t("gallery_prev")}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              className="absolute end-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/20 bg-white/5 text-white transition hover:bg-white/15 md:end-6"
              onClick={() => go(1)}
              aria-label={t("gallery_next")}
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={current.src}
              initial={{ opacity: 0, y: 24, scale: 0.94, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, scale: 0.98, filter: "blur(6px)" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto max-h-[82dvh] max-w-[min(1120px,92vw)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pointer-events-none absolute -inset-3 rounded-[1.6rem] border border-white/15" />
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[82dvh] w-auto max-w-full rounded-[1.35rem] object-contain shadow-[0_30px_120px_rgba(0,0,0,0.75)]"
              />
              <div className="pointer-events-none absolute inset-x-0 -bottom-10 flex justify-center">
                <span className="rounded-full border border-white/15 bg-black/50 px-4 py-1.5 text-[10px] tracking-[0.4em] text-white/60 backdrop-blur-md">
                  FRAME {String(active + 1).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
