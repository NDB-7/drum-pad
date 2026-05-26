import { SHORTCUTS } from "../constants";
import useKeyShortcuts from "../hooks/useKeyShortcuts";

export default function Shortcuts() {
  useKeyShortcuts();
  return (
    <div className="flex flex-col items-center gap-2">
      <h2 className="text-xl text-gray-700">Keyboard Shortcuts</h2>
      <div className="bg-gray-50 p-4 flex gap-4 rounded-xl border border-gray-200 shadow-sm shadow-gray-200">
        {SHORTCUTS.map(shortcut => (
          <div className="flex gap-2 items-center">
            <div className="border-gray-300 border size-8 flex items-center justify-center rounded text-gray-700 text-bold shadow-sm shadow-gray-200">
              {shortcut.key}
            </div>
            <span className="text-gray-600">-</span>
            <span className="text-gray-900">{shortcut.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
