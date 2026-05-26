import Dashboard from "./components/Dashboard";
import Shortcuts from "./components/Shortcuts";

export default function App() {
  return (
    <div className="flex flex-col items-center pt-6 gap-6">
      <h1 className="text-3xl font-bold">Music Dashboard</h1>
      <Dashboard />
      <Shortcuts />
    </div>
  )
}