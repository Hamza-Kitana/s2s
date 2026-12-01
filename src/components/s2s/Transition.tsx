import { motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { NAV_I18N, type MessageKey } from "@/lib/messages";
import { useI18n } from "@/lib/i18n";
import { useBoot } from "./boot";

const PAGE_KEYS: Record<string, MessageKey> = Object.fromEntries(
  NAV_I18N.map((n) => [n.to, n.key]),
);

export function PageTransition() {
  const { booting } = useBoot();
  const { t } = useI18n();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const first = useRef(true);
  const [key, setKey] = useState<string | null>(null);

  useEffect(() => {
    if (booting) return;
    if (first.current) {
      first.current = false;
      return;
    }
    setKey(`${path}-${Date.now()}`);
  }, [path, booting]);

  if (booting || !key) return null;

  const pageKey = PAGE_KEYS[path];

  return (
    <div key={key} className="pointer-events-none fixed inset-0 z-[90]">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className="absolute top-0 h-full rounded-b-[2rem] bg-foreground"
          style={{ width: "20.2%", insetInlineEnd: `${i * 20}%` }}
          initial={{ scaleY: 1, originY: 0 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.65, delay: 0.35 + i * 0.06, ease: [0.76, 0, 0.24, 1] }}
        />
      ))}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center text-background"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 0.35, duration: 0.2 }}
      >
        <span className="text-sm tracking-[0.4em]">{t("transition_to")}</span>
        <motion.span
          className="font-display text-7xl"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.28 }}
        >
          {pageKey ? t(pageKey) : "S2S"}
        </motion.span>
      </motion.div>
    </div>
  );
}
