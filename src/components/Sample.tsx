import { useSounds } from "../contexts/SoundContext";

export default function Sample({ name }: { name: string }) {
  const { play } = useSounds();

  return (
    // When active, border-gray-300
    <div
      className="bg-stone-100 text-center px-2 py-1 rounded-xl text-xl hover:bg-stone-200 border border-gray-300 cursor-pointer select-none"
      onClick={() => play(name)}
    >
      {name}
    </div>
  );
}
