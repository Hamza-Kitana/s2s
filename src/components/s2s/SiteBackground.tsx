import { ClientOnly, useRouterState } from "@tanstack/react-router";
import { YoutubeBg } from "./YoutubeBg";

/** Fixed YouTube background shared across the whole site. */
export function SiteBackground() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const onHome = path === "/";

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="city-bg absolute inset-0" />
      <ClientOnly>
        <YoutubeBg />
      </ClientOnly>
      <div
        className={
          onHome
            ? "absolute inset-0 bg-background/40 transition-colors duration-500"
            : "absolute inset-0 bg-background/82 transition-colors duration-500"
        }
      />
      <div
        className={
          onHome
            ? "scanlines absolute inset-0 opacity-40"
            : "scanlines absolute inset-0 opacity-25"
        }
      />
      <div className="bg-radial-fade absolute inset-0" />
      {!onHome && <div className="absolute inset-0 bg-background/25" />}
    </div>
  );
}
