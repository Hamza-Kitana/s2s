import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { APPLY_STEPS, DISCORD_URL } from "@/lib/gang-data";
import { Page, meta } from "@/components/s2s/Page";
import { PageHeader } from "@/components/s2s/Nav";
import { pickLocale, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/apply")({
  head: () => meta("التقديم — S2S", "طريقة التقديم على عصابة S2S عبر الديسكورد."),
  component: Apply,
});

function DiscordMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.07.07 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function Apply() {
  const { t, lang } = useI18n();

  return (
    <Page wide>
      <PageHeader kicker="JOIN US" title={t("apply_title")} sub={t("apply_sub")} />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="mx-auto flex max-w-xl flex-col items-center text-center"
      >
        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noreferrer"
          className="group relative flex flex-col items-center"
          aria-label={t("apply_discord_aria")}
        >
          <span className="absolute inset-0 -m-10 rounded-full bg-[#5865F2]/15 blur-3xl transition group-hover:bg-[#5865F2]/30" />
          <span className="relative flex h-36 w-36 items-center justify-center rounded-[2rem] border border-white/15 bg-[#5865F2] text-white shadow-[0_0_60px_rgba(88,101,242,0.45)] transition duration-500 group-hover:scale-105 group-hover:shadow-[0_0_80px_rgba(88,101,242,0.65)] md:h-44 md:w-44">
            <DiscordMark className="h-20 w-20 md:h-24 md:w-24" />
          </span>
          <span className="relative mt-6 font-display text-4xl tracking-[0.2em] text-foreground md:text-5xl">
            DISCORD
          </span>
          <span className="relative mt-2 text-sm text-muted-foreground">{t("apply_click")}</span>
        </a>

        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noreferrer"
          className="relative mt-8 inline-flex rounded-2xl bg-[#5865F2] px-8 py-3.5 text-base font-bold text-white transition hover:brightness-110 hover:shadow-[0_0_30px_rgba(88,101,242,0.5)]"
        >
          {t("apply_cta")}
        </a>
      </motion.div>

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {APPLY_STEPS.map((s, i) => (
          <motion.article
            key={pickLocale(s.t, "en")}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.55 }}
            className="card-3d relative overflow-hidden rounded-3xl border border-border bg-card/45 p-6 backdrop-blur hover:border-foreground/40"
          >
            <span className="font-display text-6xl leading-none text-foreground/10">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="mt-6 flex h-11 w-11 items-center justify-center rounded-2xl border border-foreground/30 bg-foreground text-background font-display text-xl">
              {i + 1}
            </div>
            <h3 className="mt-5 text-xl font-bold text-foreground">{pickLocale(s.t, lang)}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{pickLocale(s.d, lang)}</p>
          </motion.article>
        ))}
      </div>
    </Page>
  );
}
