import { SAMPLES } from "../constants";
import Sample from "./Sample";

export default function Dashboard() {
  return (
    <div className="bg-gray-50 p-4 grid grid-cols-2 grid-rows-2 gap-2 rounded-xl border border-gray-200">
      {SAMPLES.map(sample => (
        <Sample key={sample.filename} name={sample.name} />
      ))}
    </div>
  );
}
