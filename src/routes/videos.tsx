import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";
import { VIDEOS } from "@/lib/gang-data";
import { Page, meta } from "@/components/s2s/Page";
import { PageHeader } from "@/components/s2s/Nav";

export const Route = createFileRoute("/videos")({
  head: () => meta("الفيديوهات — S2S", "أقوى لقطات وعمليات عصابة S2S."),
  component: Videos,
});

function Videos() {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <Page wide>
      <PageHeader
        kicker="HIGHLIGHTS"
        title="الفيديوهات"
        sub="أقوى اللقطات والعمليات من شوارع لوس سانتوس"
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {VIDEOS.map((v, i) => (
          <motion.article
            key={v.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.55 }}
            className="card-3d group overflow-hidden rounded-3xl border border-border bg-card/50 hover:border-foreground/40"
          >
            <div className="relative aspect-video overflow-hidden">
              {playing === v.id ? (
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${v.id}?autoplay=1`}
                  title={v.title}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <button
                  onClick={() => setPlaying(v.id)}
                  className="group/btn relative h-full w-full text-start"
                  aria-label={`تشغيل ${v.title}`}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                    alt={v.title}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition duration-500 group-hover/btn:scale-105 group-hover/btn:grayscale-0"
                  />
                  <span className="absolute inset-0 bg-linear-to-t from-background via-background/25 to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-background shadow-glow transition group-hover/btn:scale-110">
                      <Play className="h-6 w-6 fill-current" />
                    </span>
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-2xl bg-black/70 px-2.5 py-1 text-xs text-white backdrop-blur-sm">
                    {v.time}
                  </span>
                </button>
              )}
            </div>
            <div className="p-4">
              <p className="line-clamp-2 text-sm font-bold leading-relaxed text-foreground md:text-base">
                {v.title}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </Page>
  );
}
