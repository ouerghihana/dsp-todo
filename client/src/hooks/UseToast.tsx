// Kleiner benutzerdefinierter Hook für Toast-Benachrichtigungen
import { useCallback, useState } from "react";

export type ToastType = "info" | "success" | "error";

export type ToastItem = {
  id: number;
  message: string;
  type: ToastType;
  ttl: number; // Lebensdauer in ms
};

export function useToast() {
  // Interne Liste aller aktiven Toasts
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Hilfsfunktion: neuen Toast hinzufügen
  const show = useCallback(
    (message: string, type: ToastType = "info", ttl = 1800) => {
      const id = Date.now();
      const item: ToastItem = { id, message, type, ttl };
      setToasts((prev) => [...prev, item]);

      // Nach Ablauf automatisch entfernen
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, ttl);
    },
    [],
  );

  // Toast manuell entfernen (z. B. beim Klick)
  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, show, dismiss };
}
