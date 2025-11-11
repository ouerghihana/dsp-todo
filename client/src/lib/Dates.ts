//  Hilfsfunktion zur Berechnung von Fälligkeits-Labels (Due Dates)
export function dueBadge(due?: string) {
  // Wenn kein Datum vorhanden ist
  if (!due)
    return { label: "Kein Fälligkeitsdatum", bg: "#f3f4f6", color: "#374151" };

  const now = new Date();
  const d = new Date(due);

  // Differenz in Tagen zwischen heute und dem Fälligkeitsdatum
  const diff = Math.ceil((d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (isNaN(d.getTime()))
    return { label: "Ungültiges Datum", bg: "#fee2e2", color: "#991b1b" };
  if (diff < 0)
    return {
      label: `Überfällig (${Math.abs(diff)} T.)`,
      bg: "#fee2e2",
      color: "#991b1b",
    };
  if (diff <= 2)
    return { label: `Fällig in ${diff} T.`, bg: "#fef3c7", color: "#92400e" };

  // Standard-Fall: zukünftiges Datum normal anzeigen
  return { label: d.toLocaleDateString(), bg: "#e0f2fe", color: "#075985" };
}
