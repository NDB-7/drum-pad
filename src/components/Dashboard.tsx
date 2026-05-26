import { type SampleType } from "../types";
import Sample from "./Sample"

const SAMPLES: SampleType[] = [
  {
    name: "Kick",
    filename: "kick.wav",
  },
  {
    name: "Snare",
    filename: "snare.wav",
  },
  {
    name: "Hi-Hat",
    filename: "hihat.wav",
  },
  {
    name: "Open-Hat",
    filename: "openhat.wav",
  },
];

export default function Dashboard() {
  return (
    <div className="bg-gray-50 p-4 grid grid-cols-2 grid-rows-2 gap-2 rounded-xl border border-gray-200">
        {SAMPLES.map(sample => <Sample key={sample.filename} {...sample} />)}
    </div>
  )
}