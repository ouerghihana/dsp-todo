//  TaskToolbar – bündelt FilterTabs + Suche + Sortierung
import React from "react";
import type { Task } from "../lib/types";
import FilterTabs from "./FilterTabs";
import SearchBar from "./SearchBar";
import SortDropdown from "./SortDropdown";
import type { SortDir, SortKey } from "../hooks/useVisibleTasks";

type Counts = {
  all: number;
  offen: number;
  in_bearbeitung: number;
  erledigt: number;
};

export default function TaskToolbar({
  filter,
  onFilter,
  counts,
  query,
  onQuery,
  sortKey,
  sortDir,
  onSortKey,
  onToggleDir,
}: {
  filter: "all" | Task["status"];
  onFilter: (f: "all" | Task["status"]) => void;
  counts: Counts;
  query: string;
  onQuery: (v: string) => void;
  sortKey: SortKey;
  sortDir: SortDir;
  onSortKey: (k: SortKey) => void;
  onToggleDir: () => void;
}) {
  return (
    <>
      {/* Filter-Tabs mit Zählern */}
      <FilterTabs value={filter} onChange={onFilter} counts={counts} />

      {/* Suche + Sortierung */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <SearchBar value={query} onChange={onQuery} />
        <SortDropdown
          sortKey={sortKey}
          sortDir={sortDir}
          onChangeKey={onSortKey}
          onToggleDir={onToggleDir}
        />
      </div>
    </>
  );
}
