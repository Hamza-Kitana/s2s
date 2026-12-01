import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Shield, Star, Users } from "lucide-react";
import { BOSSES, CO_BOSSES, LEADERS, MEMBERS, type MemberPerson } from "@/lib/gang-data";
import { Page, meta } from "@/components/s2s/Page";
import { PageHeader } from "@/components/s2s/Nav";
import { pickLocale, useI18n } from "@/lib/i18n";
import type { ReactNode } from "react";

export const Route = createFileRoute("/members")({
  head: () => meta("الأعضاء — S2S", "البوس والكو بوس والليدر وأعضاء عصابة S2S."),
  component: MembersPage,
});

function RankCard({
  person,
  badge,
  delay = 0,
  compact = false,
}: {
  person: MemberPerson;
  badge: ReactNode;
  delay?: number;
  compact?: boolean;
}) {
  const { lang } = useI18n();

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.45 }}
      className={
        compact
          ? "group relative overflow-hidden rounded-xl border border-border/70 bg-card/25 transition hover:border-foreground/45"
          : "group overflow-hidden rounded-2xl border border-border/80 bg-card/30 transition hover:border-foreground/40"
      }
    >
      <div className={compact ? "relative aspect-[3/4] overflow-hidden" : "relative aspect-[4/5] overflow-hidden"}>
        <img
          src={person.image}
          alt={person.name}
          loading="lazy"
          className="h-full w-full object-cover object-top grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
        {person.tag && !compact && (
          <span className="absolute start-2 top-2 font-display text-2xl text-white/15">{person.tag}</span>
        )}
        {!compact && (
          <span className="absolute end-2 top-2 flex items-center gap-1 rounded-xl border border-white/20 bg-black/40 px-1.5 py-1 text-[10px] text-white backdrop-blur-md">
            {badge}
          </span>
        )}
        <div className={compact ? "absolute inset-x-0 bottom-0 p-2 sm:p-2.5" : "absolute inset-x-0 bottom-0 p-3"}>
          <p className="text-[9px] tracking-[0.35em] text-white/65">{person.role}</p>
          <h3
            className={
              compact
                ? "font-display text-lg leading-none tracking-wide text-white sm:text-xl"
                : "font-display text-2xl tracking-wide text-white sm:text-3xl"
            }
          >
            {person.name}
          </h3>
          {person.bio && !compact && (
            <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-white/70">
              {pickLocale(person.bio, lang)}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function SectionTitle({ en, ar }: { en: string; ar: string }) {
  return (
    <div className="mb-3.5 flex items-center justify-center gap-2">
      <p className="font-display text-lg tracking-[0.3em] text-foreground">{en}</p>
      <span className="text-[10px] tracking-[0.3em] text-muted-foreground">{ar}</span>
    </div>
  );
}

function Connector() {
  return (
    <>
      <div className="mx-auto mt-1.5 h-8 w-px bg-linear-to-b from-foreground/40 to-foreground/10" />
      <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-foreground/50" />
    </>
  );
}

function MembersPage() {
  const { t } = useI18n();

  return (
    <Page wide>
      <PageHeader kicker="THE FAMILY" title={t("members_title")} sub={t("members_sub")} />

      {/* 2 BOSSES */}
      <section className="relative mx-auto max-w-xl">
        <SectionTitle en="BOSSES" ar={t("members_bosses")} />
        <div className="grid grid-cols-2 gap-3">
          {BOSSES.map((p, i) => (
            <RankCard
              key={p.name}
              person={p}
              delay={0.05 + i * 0.05}
              badge={
                <>
                  <Star className="h-3 w-3" />
                  {t("members_bosses")}
                </>
              }
            />
          ))}
        </div>
        <Connector />
      </section>

      {/* 4 CO-BOSSES */}
      <section className="relative mx-auto mt-1 max-w-3xl">
        <SectionTitle en="CO-BOSSES" ar={t("members_cobosses")} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CO_BOSSES.map((p, i) => (
            <RankCard
              key={p.name}
              person={p}
              delay={0.04 + i * 0.04}
              badge={
                <>
                  <Shield className="h-3 w-3" />
                  {t("members_cobosses")}
                </>
              }
            />
          ))}
        </div>
        <Connector />
      </section>

      {/* 3 LEADERS */}
      <section className="relative mx-auto mt-1 max-w-2xl">
        <SectionTitle en="LEADERS" ar={t("members_leaders")} />
        <div className="grid grid-cols-3 gap-3">
          {LEADERS.map((p, i) => (
            <RankCard
              key={p.name}
              person={p}
              delay={0.04 + i * 0.04}
              badge={
                <>
                  <Users className="h-3 w-3" />
                  {t("members_leaders")}
                </>
              }
            />
          ))}
        </div>
        <Connector />
      </section>

      {/* MEMBERS */}
      <section className="mt-2 w-full">
        <SectionTitle en="MEMBERS" ar={t("members_section")} />
        <div className="grid w-full grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 lg:gap-3">
          {MEMBERS.map((m, i) => (
            <RankCard key={m.name} person={m} delay={Math.min(i * 0.03, 0.24)} compact badge={null} />
          ))}
        </div>
      </section>
    </Page>
  );
}
