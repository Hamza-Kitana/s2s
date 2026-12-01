import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { S2SMark } from "./Logos";
import { useBoot } from "./boot";

export function Loader() {
  const { finishBoot } = useBoot();
  const { t } = useI18n();
  const [p, setP] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setP((v) => {
        const n = Math.min(100, v + Math.random() * 7 + 2);
        if (n >= 100) {
          clearInterval(id);
          setTimeout(() => setDone(true), 350);
        }
        return n;
      });
    }, 70);
    // Safety: never leave the app stuck behind the boot gate
    const failsafe = setTimeout(() => {
      setDone(true);
      finishBoot();
    }, 5000);
    return () => {
      clearInterval(id);
      clearTimeout(failsafe);
    };
  }, [finishBoot]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        finishBoot();
      }}
    >
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] h-dvh w-screen"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="absolute inset-0 bg-background/55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,oklch(0_0_0/0.55)_75%)]" />
          <div className="scanlines absolute inset-0 opacity-35" />
          <div className="grain pointer-events-none absolute inset-0" />

          <div className="absolute inset-0 flex items-center justify-center px-6">
            <div className="flex translate-y-4 flex-col items-center text-center md:translate-y-6">
              <motion.div
                initial={{ scale: 0.75, opacity: 0, filter: "blur(12px)" }}
                animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.05, ease: "easeOut" }}
              >
                <S2SMark className="h-48 w-48 glow-pulse drop-shadow-[0_12px_40px_rgba(0,0,0,0.55)] md:h-56 md:w-56" />
              </motion.div>
              <h1
                className="glitch mt-4 font-display text-5xl tracking-[0.35em] text-foreground md:text-6xl"
                data-text="SOUTH"
              >
                SOUTH
              </h1>
              <p className="mt-2 text-xs tracking-[0.5em] text-muted-foreground">
                S2S · JUSTICE · FIVEM
              </p>
              <div className="mt-10 h-1.5 w-64 overflow-hidden rounded-full bg-white/15 md:w-72">
                <div
                  className="h-full rounded-full bg-foreground shadow-glow transition-[width]"
                  style={{ width: `${p}%` }}
                />
              </div>
              <p className="mt-3 font-display text-2xl text-foreground tabular-nums">
                {Math.floor(p)}%
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{t("loader_text")}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
