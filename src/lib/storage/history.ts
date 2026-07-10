import type {
  HistoryRecord,
} from "@/types/history";

const KEY = "poplab_history";

export const historyStorage = {
  load(): HistoryRecord[] {
    if (typeof window === "undefined") return [];

    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  },

  append(item: HistoryRecord) {
    if (typeof window === "undefined") return;

    const current = historyStorage.load();

    // 最多保留最近 100 条
    const updated = [item, ...current].slice(0, 100);

    localStorage.setItem(KEY, JSON.stringify(updated));
  },

  clear() {
    if (typeof window === "undefined") return;

    localStorage.removeItem(KEY);
  },
};