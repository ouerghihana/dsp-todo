// Kleine Pill-Buttons für die Filterauswahl
import React from "react";
import type { Task } from "../lib/types";

type Props = {
  value: "all" | Task["status"];
  onChange: (v: "all" | Task["status"]) => void;
  counts?: Partial<Record<"all" | Task["status"], number>>;
};

const labels: Record<"all" | Task["status"], string> = {
  all: "Alle",
  offen: "Offen",
  in_bearbeitung: "In Bearbeitung",
  erledigt: "Erledigt",
};

export default function FilterTabs({ value, onChange, counts }: Props) {
  const keys: Array<"all" | Task["status"]> = [
    "all",
    "offen",
    "in_bearbeitung",
    "erledigt",
  ];

  return (
    <div className="flex gap-2 mb-4">
      {keys.map((k) => {
        const active = value === k;
        const badge = counts?.[k] ?? undefined;

        return (
          <button
            key={k}
            onClick={() => onChange(k)}
            className={`px-3 py-1 rounded-full border transition ${
              active ? "bg-black text-white" : "bg-white text-gray-900"
            }`}
            aria-pressed={active}
          >
            {labels[k]}
            {typeof badge === "number" && (
              <span
                className={`ml-2 inline-block min-w-[1.5rem] text-center text-xs rounded-full px-1 ${
                  active ? "bg-white/20" : "bg-gray-100 text-gray-700"
                }`}
              >
                {badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
