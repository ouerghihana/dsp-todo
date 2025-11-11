// Kopfbereich mit typografisch sauberer Überschrift + dünner Fortschrittsleiste
import React from "react";
import type { Task } from "../lib/types";

export default function StatsHeader({ tasks }: { tasks: Task[] }) {
  const total = tasks.length;                               // Gesamtzahl
  const done = tasks.filter((t) => t.status === "erledigt").length; // Erledigte
  const pct = total ? Math.round((done / total) * 100) : 0; // Prozent

  return (
    <div className="mb-5">
      {/* Überschrift + Kennzahlen rechtsbündig mit tabellarischen Ziffern */}
      <div className="flex items-end justify-between">
<h1 className="font-display text-4xl font-semibold text-blue-900 tracking-tight">
  Aufgabenliste
</h1>


        <div className="text-sm text-gray-600 tabular-nums">
          {done}/{total} erledigt • {pct}%
        </div>
      </div>

      {/* Dünner Fortschrittsbalken mit abgerundeten Enden */}
      <div className="mt-3 h-2 w-full rounded-full bg-gray-200 overflow-hidden">
        <div
          className="h-2 bg-green-500 transition-all duration-300"
          style={{ width: `${pct}%` }}
          aria-label={`Fortschritt ${pct} Prozent`}
        />
      </div>
    </div>
  );
}
