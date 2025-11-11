// 🔍 SearchBar-Komponente – Eingabefeld für Suche (Titel + Beschreibung)
import React from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative w-full">
      <input
        type="search"
        placeholder="Suche (Titel oder Beschreibung)…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-blue-200 rounded-lg px-3 py-2
                   focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none
                   transition duration-200"
      />
      <span className="absolute right-3 top-2.5 text-blue-400">🔍</span>
    </div>
  );
}
