import { useEffect } from "react";
import { SHORTCUTS } from "../constants";
import { useSounds } from "../contexts/SoundContext";

export default function useKeyShortcuts() {
  const { play } = useSounds();

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const s = SHORTCUTS.find(sc => sc.key == event.key);
      if (s) play(s.name);
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
}
