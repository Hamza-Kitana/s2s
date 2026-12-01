import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Crown, Shield, Star } from "lucide-react";
import { KING, BOSS, COBOSS, MEMBERS } from "@/lib/gang-data";
import { Page, meta } from "@/components/s2s/Page";
import { PageHeader } from "@/components/s2s/Nav";

export const Route = createFileRoute("/members")({
  head: () => meta("الأعضاء — S2S", "الكنج والبوس والكو بوس وأعضاء عصابة S2S."),
  component: Members,
});

function Members() {
  return (
    <Page wide>
      <PageHeader kicker="THE FAMILY" title="الأعضاء" sub="الهرم واضح: الكنج، القيادة، بعدين العيلة" />

      {/* THE KING — centered */}
      <section className="mx-auto flex max-w-md flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 flex items-center gap-2"
        >
          <Crown className="h-4 w-4 text-foreground" />
          <p className="font-display text-2xl tracking-[0.35em] text-foreground">THE KING</p>
          <span className="text-xs tracking-[0.3em] text-muted-foreground">الكنج</span>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="group relative w-full overflow-hidden rounded-[2rem] border border-foreground/40 bg-card/40 shadow-[0_0_50px_rgba(255,255,255,0.06)]"
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={KING.image}
              alt={KING.name}
              loading="lazy"
              className="h-full w-full object-cover object-top grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/35 to-transparent" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
              <span className="rounded-2xl border border-white/25 bg-black/40 px-3 py-1 text-xs tracking-[0.3em] text-white backdrop-blur-md">
                {KING.tag}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/30 bg-white text-background">
                <Crown className="h-5 w-5" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5 text-center">
              <p className="text-[11px] tracking-[0.45em] text-white/70">{KING.role}</p>
              <h3 className="mt-1 font-display text-5xl tracking-wide text-white">{KING.name}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-white/75">{KING.bio}</p>
            </div>
          </div>
        </motion.article>

        {/* connector line down to leadership */}
        <div className="mt-2 h-10 w-px bg-linear-to-b from-foreground/50 to-foreground/10" />
        <div className="mb-2 h-2 w-2 rounded-full bg-foreground/70 shadow-glow" />
      </section>

      {/* BOSS + CO-BOSS under the king */}
      <section className="relative mx-auto mt-2 max-w-4xl">
        <div className="mb-5 flex items-center justify-center gap-3">
          <p className="font-display text-2xl tracking-[0.3em] text-foreground">LEADERSHIP</p>
          <span className="text-xs tracking-[0.3em] text-muted-foreground">البوس والكو بوس</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            { p: BOSS, icon: <Star className="h-4 w-4" />, label: "البوس" },
            { p: COBOSS, icon: <Shield className="h-4 w-4" />, label: "الكو بوس" },
          ].map((item, i) => (
            <motion.article
              key={item.p.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 + i * 0.08, duration: 0.55 }}
              className="card-3d group overflow-hidden rounded-3xl border border-border bg-card/40 hover:border-foreground/45"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <img
                  src={item.p.image}
                  alt={item.p.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background via-background/45 to-transparent" />
                <span className="absolute left-3 top-3 font-display text-4xl text-white/18">{item.p.tag}</span>
                <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-2xl border border-white/25 bg-black/40 px-2.5 py-1.5 text-xs text-white backdrop-blur-md">
                  {item.icon}
                  {item.label}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] tracking-[0.4em] text-white/70">{item.p.role}</p>
                  <h3 className="font-display text-4xl tracking-wide text-white">{item.p.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-white/75">{item.p.bio}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mx-auto mt-2 h-10 w-px bg-linear-to-b from-foreground/40 to-foreground/10" />
        <div className="mx-auto mb-2 h-2 w-2 rounded-full bg-foreground/50" />
      </section>

      {/* MEMBERS */}
      <section className="mt-4">
        <div className="mb-5 flex items-center justify-center gap-3">
          <p className="font-display text-2xl tracking-[0.3em] text-foreground">MEMBERS</p>
          <span className="text-xs tracking-[0.3em] text-muted-foreground">الأعضاء</span>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-5">
          {MEMBERS.map((m, i) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="card-3d group relative overflow-hidden rounded-3xl border border-border bg-card/40 hover:border-foreground/50"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top grayscale transition duration-700 group-hover:scale-110 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-2xl tracking-wide text-white">{m.name}</p>
                  <p className="mt-0.5 text-xs tracking-[0.35em] text-white/65">{m.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </Page>
  );
}
