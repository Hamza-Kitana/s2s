import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Crown, Shield, Star } from "lucide-react";
import { KING, BOSS, COBOSS, MEMBERS } from "@/lib/gang-data";
import { Page, meta } from "@/components/s2s/Page";
import { PageHeader } from "@/components/s2s/Nav";
import { pickLocale, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/members")({
  head: () => meta("الأعضاء — S2S", "الكنج والبوس والكو بوس وأعضاء عصابة S2S."),
  component: Members,
});

function Members() {
  const { t, lang } = useI18n();

  return (
    <Page wide>
      <PageHeader kicker="THE FAMILY" title={t("members_title")} sub={t("members_sub")} />

      {/* THE KING — compact center */}
      <section className="mx-auto flex max-w-[13.5rem] flex-col items-center sm:max-w-[15rem]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-3 flex items-center gap-2"
        >
          <Crown className="h-3.5 w-3.5 text-foreground" />
          <p className="font-display text-lg tracking-[0.35em] text-foreground">THE KING</p>
          <span className="text-[10px] tracking-[0.3em] text-muted-foreground">{t("members_king_ar")}</span>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="group relative w-full overflow-hidden rounded-2xl border border-foreground/35 bg-card/30 shadow-[0_0_36px_rgba(255,255,255,0.05)]"
        >
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={KING.image}
              alt={KING.name}
              loading="lazy"
              className="h-full w-full object-cover object-top grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-2.5">
              <span className="rounded-xl border border-white/20 bg-black/40 px-2 py-0.5 text-[10px] tracking-[0.25em] text-white backdrop-blur-md">
                {KING.tag}
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-xl border border-white/25 bg-white text-background">
                <Crown className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-3 text-center">
              <p className="text-[9px] tracking-[0.4em] text-white/65">{KING.role}</p>
              <h3 className="mt-0.5 font-display text-3xl tracking-wide text-white">{KING.name}</h3>
              <p className="mx-auto mt-1 line-clamp-2 text-[11px] leading-snug text-white/70">
                {pickLocale(KING.bio, lang)}
              </p>
            </div>
          </div>
        </motion.article>

        <div className="mt-1.5 h-8 w-px bg-linear-to-b from-foreground/50 to-foreground/10" />
        <div className="mb-1.5 h-1.5 w-1.5 rounded-full bg-foreground/70 shadow-glow" />
      </section>

      {/* BOSS + CO-BOSS */}
      <section className="relative mx-auto mt-1 max-w-xl">
        <div className="mb-3.5 flex items-center justify-center gap-2">
          <p className="font-display text-lg tracking-[0.3em] text-foreground">LEADERSHIP</p>
          <span className="text-[10px] tracking-[0.3em] text-muted-foreground">{t("members_leadership")}</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { p: BOSS, icon: <Star className="h-3 w-3" />, label: t("members_boss") },
            { p: COBOSS, icon: <Shield className="h-3 w-3" />, label: t("members_coboss") },
          ].map((item, i) => (
            <motion.article
              key={item.p.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 + i * 0.06, duration: 0.45 }}
              className="group overflow-hidden rounded-2xl border border-border/80 bg-card/30 transition hover:border-foreground/40"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={item.p.image}
                  alt={item.p.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
                <span className="absolute left-2 top-2 font-display text-2xl text-white/15">{item.p.tag}</span>
                <span className="absolute right-2 top-2 flex items-center gap-1 rounded-xl border border-white/20 bg-black/40 px-1.5 py-1 text-[10px] text-white backdrop-blur-md">
                  {item.icon}
                  {item.label}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <p className="text-[9px] tracking-[0.35em] text-white/65">{item.p.role}</p>
                  <h3 className="font-display text-2xl tracking-wide text-white sm:text-3xl">{item.p.name}</h3>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-white/70">
                    {pickLocale(item.p.bio, lang)}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mx-auto mt-1.5 h-8 w-px bg-linear-to-b from-foreground/40 to-foreground/10" />
        <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-foreground/50" />
      </section>

      {/* MEMBERS — full width right to left */}
      <section className="mt-2 w-full">
        <div className="mb-3.5 flex items-center justify-center gap-2">
          <p className="font-display text-lg tracking-[0.3em] text-foreground">MEMBERS</p>
          <span className="text-[10px] tracking-[0.3em] text-muted-foreground">{t("members_section")}</span>
        </div>
        <div className="grid w-full grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 lg:gap-3">
          {MEMBERS.map((m, i) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.03, 0.24), duration: 0.4 }}
              className="group relative overflow-hidden rounded-xl border border-border/70 bg-card/25 transition hover:border-foreground/45"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top grayscale transition duration-700 group-hover:scale-110 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background via-background/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-2 sm:p-2.5">
                  <p className="font-display text-lg leading-none tracking-wide text-white sm:text-xl">{m.name}</p>
                  <p className="mt-0.5 text-[9px] tracking-[0.28em] text-white/60">{m.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </Page>
  );
}
