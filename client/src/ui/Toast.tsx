import React from "react";
import type { ToastItem } from "../hooks/UseToast";

// 🎨 Farbpalette je nach Typ
const color = {
  info: "bg-sky-500/90 text-white",
  success: "bg-green-100 text-green-800 border border-green-300",
  error: "bg-rose-500/90 text-white",
} as const;

export function ToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}) {
  return (
    // 📍 Position: oben zentriert
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed top-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-[1000]"
    >
      {toasts.map((t) => (
        // 🔔 Einzelner Toast
        <div
          key={t.id}
          onClick={() => onDismiss(t.id)}
          title="Schließen"
          className={`px-5 py-3 rounded-xl shadow-lg text-sm font-medium ${color[t.type]} 
                     cursor-pointer backdrop-blur-md transition-all duration-300
                     hover:scale-[1.03] hover:shadow-xl animate-fadeInUp`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
