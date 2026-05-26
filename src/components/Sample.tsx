import useSound from "../hooks/useSound";
import type { SampleType } from "../types";
import playAudio from "../utils/playAudio";

export default function Sample({name, filename}: SampleType) {
  const audio = useSound(filename);
  
  return ( // When active, border-gray-300 
    <div
      className="bg-stone-100 text-center px-2 py-1 rounded-xl text-xl hover:bg-stone-200 border border-gray-300 cursor-pointer select-none"
      onClick={() => playAudio(audio)}
    >
        {name}
      </div>
  )
}