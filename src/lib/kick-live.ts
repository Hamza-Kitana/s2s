import { STREAMERS } from "./gang-data";

export type StreamLiveMap = Record<string, boolean>;

/** Check Kick channel live status on the server (avoids browser CORS). */
export async function fetchKickLiveMap(
  streamers: typeof STREAMERS = STREAMERS,
): Promise<StreamLiveMap> {
  const entries = await Promise.all(
    streamers.map(async (s) => {
      if (s.platform.toLowerCase() !== "kick" || !s.channel.trim()) {
        return [s.name, s.live] as const;
      }

      try {
        const res = await fetch(`https://kick.com/api/v2/channels/${encodeURIComponent(s.channel)}`, {
          headers: { Accept: "application/json" },
          signal: AbortSignal.timeout(6000),
        });
        if (!res.ok) return [s.name, false] as const;
        const data = (await res.json()) as { livestream?: unknown };
        return [s.name, Boolean(data.livestream)] as const;
      } catch {
        return [s.name, false] as const;
      }
    }),
  );

  return Object.fromEntries(entries);
}
