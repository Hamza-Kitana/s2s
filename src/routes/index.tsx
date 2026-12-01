import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { JusticeLogo, S2SMark } from "@/components/s2s/Logos";
import { useBoot } from "@/components/s2s/boot";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "S2S — عصابة سيرفر Justice" },
      { name: "description", content: "الموقع الرسمي لعصابة S2S على سيرفر Justice FiveM." },
      { property: "og:title", content: "S2S — عصابة سيرفر Justice" },
      { property: "og:description", content: "الموقع الرسمي لعصابة S2S على سيرفر Justice FiveM." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { booting } = useBoot();
  const { t } = useI18n();
  const show = !booting;

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-transparent">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b from-background/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background/80 to-transparent" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ delay: 0.05, duration: 0.5 }}
          className="mb-3 text-[11px] tracking-[0.7em] text-white/55 md:mb-4"
        >
          WELCOME TO THE FAMILY
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.82, filter: "blur(16px)" }}
          animate={
            show
              ? { opacity: 1, scale: 1, filter: "blur(0px)" }
              : { opacity: 0, scale: 0.82, filter: "blur(16px)" }
          }
          transition={{ delay: 0.12, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center"
        >
          <motion.div
            animate={show ? { y: [0, -8, 0] } : { y: 0 }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
            className="relative"
          >
            <S2SMark className="relative h-[min(58vw,19rem)] w-[min(58vw,19rem)] drop-shadow-[0_18px_50px_rgba(0,0,0,0.55)] md:h-[min(42vw,26rem)] md:w-[min(42vw,26rem)] lg:h-[28rem] lg:w-[28rem]" />
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={show ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-5 max-w-sm text-base text-white/75 md:mt-6 md:text-lg"
        >
          {t("home_tagline")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-7 flex flex-wrap justify-center gap-3 md:mt-8"
        >
          <Link
            to="/apply"
            className="rounded-2xl bg-white px-7 py-3 font-bold text-background transition hover:shadow-glow"
          >
            {t("home_join")}
          </Link>
          <Link
            to="/members"
            className="rounded-2xl border border-white/70 px-7 py-3 text-white transition hover:bg-white/10"
          >
            {t("home_members")}
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute bottom-6 end-6 z-10 flex items-center gap-3 rounded-3xl border border-white/15 bg-black/35 p-3 pe-4 backdrop-blur-md"
      >
        <JusticeLogo className="h-12 w-12 drop-shadow-[0_0_18px_rgba(56,180,255,0.35)]" />
        <div className="text-end">
          <p className="text-[10px] text-white/55">{t("home_server")}</p>
          <p className="font-display text-xl tracking-wider text-white">JUSTICE</p>
          <p className="flex items-center gap-2 text-[10px] text-white/55">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-online" /> FiveM · Online
          </p>
        </div>
      </motion.div>
    </main>
  );
}
