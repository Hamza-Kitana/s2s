import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Languages, Menu, X } from "lucide-react";
import { DISCORD_URL } from "@/lib/gang-data";
import { NAV_I18N } from "@/lib/messages";
import { useI18n } from "@/lib/i18n";
import { S2SMark } from "./Logos";

export function Nav() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const onHome = path === "/";
  const { t, lang, toggleLang } = useI18n();

  return (
    <header
      className={
        onHome
          ? "fixed inset-x-0 top-0 z-50 border-b border-transparent bg-transparent"
          : "fixed inset-x-0 top-0 z-50 border-b border-border/30 bg-background/25 backdrop-blur-xl"
      }
    >
      <div className="grid h-16 w-full grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 justify-self-start text-foreground">
          <S2SMark className="h-11 w-11" />
          <span className="font-display text-2xl tracking-widest">S2S</span>
        </Link>
        <nav className="hidden items-center justify-center gap-1 md:flex">
          {NAV_I18N.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className="nav-link rounded-2xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground nav-active" }}
            >
              {t(n.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-self-end gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-bold tracking-wider text-foreground transition hover:bg-white/10"
            aria-label={t("lang_switch")}
            title={t("lang_switch")}
          >
            <Languages className="h-4 w-4" />
            <span>{t("lang_switch_short")}</span>
          </button>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-2xl bg-foreground px-5 py-2 text-sm font-bold text-background transition hover:shadow-glow md:block"
          >
            Discord
          </a>
          <button
            className="rounded-2xl p-2 text-foreground md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={t("nav_menu")}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          className={
            onHome
              ? "flex flex-col border-t border-border/20 bg-background/70 p-4 backdrop-blur-xl md:hidden"
              : "flex flex-col border-t border-border/30 bg-background/90 p-4 backdrop-blur-xl md:hidden"
          }
        >
          {NAV_I18N.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-3 py-2 text-foreground"
            >
              {t(n.key)}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              toggleLang();
              setOpen(false);
            }}
            className="mt-2 flex items-center gap-2 rounded-2xl px-3 py-2 text-start text-foreground"
          >
            <Languages className="h-4 w-4" />
            {lang === "ar" ? "English" : "العربية"}
          </button>
        </nav>
      )}
    </header>
  );
}

export function PageHeader({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (
    <div className="mb-14 text-center">
      <p className="text-xs tracking-[0.5em] text-muted-foreground">{kicker}</p>
      <h1
        className="glitch mt-3 font-display text-6xl text-foreground md:text-8xl"
        data-text={title}
      >
        {title}
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{sub}</p>
      <div className="mx-auto mt-6 h-px w-40 bg-linear-to-r from-transparent via-foreground to-transparent" />
    </div>
  );
}
