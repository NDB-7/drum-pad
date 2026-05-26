import React, { createContext, useContext, useMemo } from "react";
import { SAMPLES } from "../constants";

type Value = { play: (name: string) => void };
const SoundContext = createContext<Value | undefined>(undefined);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const sounds = useMemo(() => {
    const m: Record<string, HTMLAudioElement> = {};
    for (const s of SAMPLES) {
      const a = new Audio("/sounds/" + s.filename);
      a.preload = "auto";
      m[s.name] = a;
    }
    return m;
  }, []);

  const play = (name: string) => {
    const a = sounds[name];
    if (!a) return;
    a.currentTime = 0;
    a.play().catch(e => console.warn(e));
  };

  return (
    <SoundContext.Provider value={{ play }}>{children}</SoundContext.Provider>
  );
}

export function useSounds() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSounds must be used inside SoundProvider");
  return ctx;
}
