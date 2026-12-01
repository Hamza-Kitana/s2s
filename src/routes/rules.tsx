import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { RULES, RULE_SECTIONS } from "@/lib/gang-data";
import { Page, meta } from "@/components/s2s/Page";
import { PageHeader } from "@/components/s2s/Nav";

export const Route = createFileRoute("/rules")({
  head: () => meta("القوانين — S2S", "قوانين عصابة S2S اللي لازم كل عضو يلتزم فيها."),
  component: Rules,
});

function Rules() {
  const [active, setActive] = useState(RULES[0]?.id ?? "");

  const bySection = useMemo(() => {
    return RULE_SECTIONS.map((section) => ({
      section,
      rules: RULES.filter((r) => r.section === section),
    })).filter((g) => g.rules.length > 0);
  }, []);

  useEffect(() => {
    const nodes = RULES.map((r) => document.getElementById(`rule-${r.id}`)).filter(
      (n): n is HTMLElement => Boolean(n),
    );
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(visible.target.id.replace(/^rule-/, ""));
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.25, 0.5] },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(`rule-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    setActive(id);
  };

  return (
    <Page wide>
      <PageHeader kicker="THE CODE" title="القوانين" sub="اللي بيكسر القانون… بيطلع من العيلة" />

      <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-6">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-border bg-card/40 p-3 backdrop-blur-xl">
            <p className="mb-3 px-2 text-xs tracking-[0.35em] text-muted-foreground">الأقسام</p>
            <div className="space-y-4">
              {bySection.map((group) => (
                <div key={group.section}>
                  <p className="mb-1.5 px-2 text-sm font-bold text-foreground">{group.section}</p>
                  <div className="space-y-1">
                    {group.rules.map((r) => {
                      const isActive = active === r.id;
                      const num = String(RULES.findIndex((x) => x.id === r.id) + 1).padStart(2, "0");
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => scrollTo(r.id)}
                          className={
                            isActive
                              ? "flex w-full items-center gap-2.5 rounded-2xl bg-foreground px-3 py-2 text-start text-background transition"
                              : "flex w-full items-center gap-2.5 rounded-2xl px-3 py-2 text-start text-muted-foreground transition hover:bg-foreground/10 hover:text-foreground"
                          }
                        >
                          <span className="font-display text-base leading-none opacity-70">{num}</span>
                          <span className="truncate text-sm font-medium">{r.t}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div className="grid gap-3 sm:grid-cols-2">
          {RULES.map((r, i) => (
            <motion.article
              key={r.id}
              id={`rule-${r.id}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: Math.min(i * 0.04, 0.2), duration: 0.45 }}
              className="group flex gap-3 overflow-hidden rounded-3xl border border-border bg-card/40 p-3 transition hover:border-foreground/35"
            >
              <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-32">
                <img
                  src={r.image}
                  alt={r.t}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
                <span className="absolute bottom-1.5 right-1.5 font-display text-2xl leading-none text-white/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="min-w-0 flex-1 py-0.5 pe-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-border px-2 py-0.5 text-[10px] tracking-wider text-muted-foreground">
                    {r.section}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl tracking-wide text-foreground sm:text-3xl">
                  {r.t}
                </h3>
                <p className="mt-1 line-clamp-3 text-sm leading-6 text-muted-foreground">{r.d}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Page>
  );
}
