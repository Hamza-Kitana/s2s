import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";
import { VIDEOS } from "@/lib/gang-data";
import { Page, meta } from "@/components/s2s/Page";
import { PageHeader } from "@/components/s2s/Nav";
import { pickLocale, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/videos")({
  head: () => meta("الفيديوهات — S2S", "أقوى لقطات وعمليات عصابة S2S."),
  component: Videos,
});

function Videos() {
  const [playing, setPlaying] = useState<string | null>(null);
  const { t, lang } = useI18n();

  return (
    <Page wide>
      <PageHeader kicker="HIGHLIGHTS" title={t("videos_title")} sub={t("videos_sub")} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {VIDEOS.map((v, i) => {
          const title = pickLocale(v.title, lang);
          return (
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
                    title={title}
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />
                ) : (
                  <button
                    onClick={() => setPlaying(v.id)}
                    className="group/btn relative h-full w-full text-start"
                    aria-label={`${t("videos_play")} ${title}`}
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                      alt={title}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale transition duration-500 group-hover/btn:scale-105 group-hover/btn:grayscale-0"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-background via-background/25 to-transparent" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-background shadow-glow transition group-hover/btn:scale-110">
                        <Play className="h-6 w-6 fill-current" />
                      </span>
                    </span>
                    <span className="absolute bottom-3 start-3 rounded-2xl bg-black/70 px-2.5 py-1 text-xs text-white backdrop-blur-sm">
                      {v.time}
                    </span>
                  </button>
                )}
              </div>
              <div className="p-4">
                <p className="line-clamp-2 text-sm font-bold leading-relaxed text-foreground md:text-base">
                  {title}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Page>
  );
}
