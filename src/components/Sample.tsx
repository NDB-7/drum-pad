import type { SampleType } from "../types";

export default function Sample({name, filename}: SampleType) {
  return ( // When active, border-gray-300 
    <div className="bg-stone-100 text-center px-2 py-1 rounded-xl text-xl hover:bg-stone-200 border border-gray-300 cursor-pointer">{name}</div>
  )
}