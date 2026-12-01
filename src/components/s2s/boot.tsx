import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type BootContextValue = {
  booting: boolean;
  finishBoot: () => void;
};

const BootContext = createContext<BootContextValue | null>(null);

export function BootProvider({ children }: { children: ReactNode }) {
  const [booting, setBooting] = useState(true);
  const value = useMemo(
    () => ({
      booting,
      finishBoot: () => setBooting(false),
    }),
    [booting],
  );
  return <BootContext.Provider value={value}>{children}</BootContext.Provider>;
}

export function useBoot() {
  const ctx = useContext(BootContext);
  if (!ctx) throw new Error("useBoot must be used within BootProvider");
  return ctx;
}
