const KEY = "poplab_streak";

export const streakStorage = {
  load() {
    if (typeof window === "undefined") return 0;
    return Number(localStorage.getItem(KEY) || 0);
  },

  set(value: number) {
    localStorage.setItem(KEY, String(value));
  },

  clear() {
    localStorage.removeItem(KEY);
  },
};