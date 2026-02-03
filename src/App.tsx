import { useMemo, useState } from "react";

// =============================
// Vehicle Interface
// =============================
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// =============================
// Car Class implementing Vehicle
// =============================
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

// =============================
// React Component (App)
// =============================
export default function App() {
  const car = useMemo(() => new Car("Toyota", "Corolla", 2022), []);

  const [log, setLog] = useState<string[]>([]);

  const handleStart = () => {
    car.start();
    setLog((prev) => [...prev, "Car engine started"]);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white shadow-xl rounded-2xl p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center">
          Vehicle Interface Demo
        </h1>

        <div className="grid grid-cols-1 gap-3 text-sm">
          <div className="p-3 rounded-xl bg-gray-50 border">
            <strong>Make:</strong> {car.make}
          </div>

          <div className="p-3 rounded-xl bg-gray-50 border">
            <strong>Model:</strong> {car.model}
          </div>

          <div className="p-3 rounded-xl bg-gray-50 border">
            <strong>Year:</strong> {car.year}
          </div>
        </div>

        <button
          onClick={handleStart}
          className="w-full py-3 rounded-xl bg-black text-white font-medium hover:opacity-90 transition"
        >
          Start Engine
        </button>

        <div className="space-y-2">
          <h2 className="font-semibold">Console Output Simulation</h2>
          <div className="bg-gray-900 text-green-400 text-sm p-3 rounded-xl h-32 overflow-auto font-mono">
            {log.length === 0 && (
              <div className="opacity-60">No logs yet...</div>
            )}
            {log.map((entry, i) => (
              <div key={i}>{entry}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
