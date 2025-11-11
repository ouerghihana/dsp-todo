//  SortDropdown – Auswahl für Sortierschlüssel + Richtung
import React from "react";

type Props = {
  sortKey: "due_date" | "status" | "title";
  sortDir: "asc" | "desc";
  onChangeKey: (k: "due_date" | "status" | "title") => void;
  onToggleDir: () => void;
};

export default function SortDropdown({
  sortKey,
  sortDir,
  onChangeKey,
  onToggleDir,
}: Props) {
  return (
    <div className="flex items-center gap-2">
      <select
        value={sortKey}
        onChange={(e) => onChangeKey(e.target.value as Props["sortKey"])}
        className="border border-blue-200 rounded-lg px-3 py-2
                   focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:outline-none
                   focus:border-blue-400"
      >
        <option value="due_date">Sortieren: Fälligkeitsdatum</option>
        <option value="status">Sortieren: Status</option>
        <option value="title">Sortieren: Titel</option>
      </select>

      <button
        onClick={onToggleDir}
        className="px-3 py-2 text-sm rounded-lg border border-blue-200 bg-blue-50 text-blue-700
                   hover:bg-blue-100"
        title={sortDir === "asc" ? "Aufsteigend" : "Absteigend"}
      >
        {sortDir === "asc" ? "↑" : "↓"}
      </button>
    </div>
  );
}
