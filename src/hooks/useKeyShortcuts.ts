import { useEffect } from "react";
import { SHORTCUTS } from "../constants";

export default function useKeyShortcuts() {
  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      SHORTCUTS.forEach(shortcut => {
        if (event.key === shortcut.key) {
          
        }
      })
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, []);
}