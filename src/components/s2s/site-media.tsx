import { createContext, useContext, useState, type ReactNode } from "react";

type SiteMediaCtx = {
  video: HTMLVideoElement | null;
  setVideoNode: (el: HTMLVideoElement | null) => void;
};

const SiteMediaContext = createContext<SiteMediaCtx | null>(null);

export function SiteMediaProvider({ children }: { children: ReactNode }) {
  const [video, setVideoNode] = useState<HTMLVideoElement | null>(null);

  return (
    <SiteMediaContext.Provider value={{ video, setVideoNode }}>
      {children}
    </SiteMediaContext.Provider>
  );
}

export function useSiteMedia() {
  const ctx = useContext(SiteMediaContext);
  if (!ctx) throw new Error("useSiteMedia must be used within SiteMediaProvider");
  return ctx;
}
