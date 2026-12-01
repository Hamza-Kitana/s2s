import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink, Eye, Radio, Users } from "lucide-react";
import { STREAMERS } from "@/lib/gang-data";
import { fetchKickLiveMap } from "@/lib/kick-live";
import { Page, meta } from "@/components/s2s/Page";
import { PageHeader } from "@/components/s2s/Nav";
import { StreamEmbed } from "@/components/s2s/StreamEmbed";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/streamers")({
  head: () => meta("الستريمرز — S2S", "ستريمرز عصابة S2S على سيرفر Justice."),
  loader: async () => ({ liveMap: await fetchKickLiveMap() }),
  component: Streamers,
});

function Streamers() {
  const { liveMap } = Route.useLoaderData();
  const { t } = useI18n();

  return (
    <Page wide>
      <PageHeader kicker="ON AIR" title={t("streamers_title")} sub={t("streamers_sub")} />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {STREAMERS.map((s, i) => {
          const isLive = liveMap[s.name] ?? false;

          return (
            <motion.article
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              className={
                isLive
                  ? "group overflow-hidden rounded-2xl border border-live/40 bg-card/45"
                  : "group overflow-hidden rounded-2xl border border-white/10 bg-card/35"
              }
            >
              <div className="relative aspect-video overflow-hidden bg-black">
                <img
                  src={s.image}
                  alt={s.displayName}
                  loading="lazy"
                  className={
                    isLive
                      ? "absolute inset-0 h-full w-full object-cover opacity-35 blur-sm"
                      : "absolute inset-0 h-full w-full object-cover object-top grayscale contrast-90 brightness-75 transition duration-700 group-hover:scale-105"
                  }
                />

                {isLive ? (
                  <ClientOnly>
                    <StreamEmbed
                      platform={s.platform}
                      channel={s.channel}
                      previewVideoId={s.previewVideoId}
                      title={s.displayName}
                    />
                  </ClientOnly>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-linear-to-t from-black via-black/55 to-black/25" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-3 text-center">
                      <span className="rounded-full border border-white/25 bg-black/55 px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-white/85 backdrop-blur-md">
                        OFFLINE
                      </span>
                      <p className="text-xs text-white/55">{t("streamers_offline")}</p>
                    </div>
                  </>
                )}

                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between p-2">
                  {isLive ? (
                    <span className="live-badge inline-flex items-center gap-1 rounded-lg bg-live px-2 py-0.5 text-[10px] font-black text-white">
                      <span className="live-dot" />
                      <Radio className="h-3 w-3" />
                      LIVE
                    </span>
                  ) : (
                    <span className="rounded-lg border border-white/20 bg-zinc-800/90 px-2 py-0.5 text-[10px] font-bold tracking-wider text-zinc-300 backdrop-blur-md">
                      OFFLINE
                    </span>
                  )}
                  <span className="rounded-lg border border-white/20 bg-black/55 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-md">
                    {s.platform}
                  </span>
                </div>

                <div
                  className={
                    isLive
                      ? "pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-black via-black/65 to-transparent p-2.5 pt-10"
                      : "pointer-events-none absolute inset-x-0 bottom-0 z-10 p-2.5"
                  }
                >
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <h3 className="truncate font-display text-2xl tracking-wide text-white">
                          {s.displayName}
                        </h3>
                        {s.verified && (
                          <BadgeCheck className="h-4 w-4 shrink-0 fill-[#1d9bf0] text-white" />
                        )}
                      </div>
                      <p className="truncate text-[11px] text-white/65">@{s.name}</p>
                    </div>
                    {isLive && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-black/50 px-1.5 py-0.5 text-[10px] text-white">
                        <Eye className="h-3 w-3" />
                        {s.viewers}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 px-2.5 py-2">
                <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Users className="h-3 w-3" />
                  {s.followers}
                </span>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    isLive
                      ? "inline-flex items-center gap-1 rounded-xl bg-foreground px-2.5 py-1 text-[11px] font-bold text-background transition hover:shadow-glow"
                      : "inline-flex items-center gap-1 rounded-xl border border-white/20 bg-white/5 px-2.5 py-1 text-[11px] font-bold text-white/85 transition hover:bg-white/10"
                  }
                >
                  {isLive ? t("streamers_open_live") : t("streamers_open_channel")}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Page>
  );
}
