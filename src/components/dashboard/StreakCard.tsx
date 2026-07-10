"use client";

import { useStreak } from "@/hooks/useStreak";

export default function StreakCard() {
  const { streak, increase } = useStreak();

  return (
    <div className="border p-4 rounded">
      <h2>Streak</h2>
      <p>🔥{streak} days</p>

      <button onClick={increase}>+1 test</button>
    </div>
  );
}