"use client";

import { useStatistics } from "@/hooks/useStatistics";

export default function StatisticsCard() {
  const stats = useStatistics();

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="text-lg font-semibold">
        📊Statistics
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Your training summary.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">

        <div className="rounded-lg border p-4">
          <p className="text-sm text-slate-500">
            Total Sessions
          </p>

          <p className="mt-2 text-2xl font-bold">
            {stats.totalSessions}
          </p>
        </div>

        <div className="rounded-lg border p-4">
          <p className="text-sm text-slate-500">
            This Week
          </p>

          <p className="mt-2 text-2xl font-bold">
            {stats.thisWeek}
          </p>
        </div>

        <div className="rounded-lg border p-4">
          <p className="text-sm text-slate-500">
            Current Streak
          </p>

          <p className="mt-2 text-2xl font-bold">
            {stats.streak}
          </p>
        </div>

        <div className="rounded-lg border p-4">
          <p className="text-sm text-slate-500">
            Average BPM
          </p>

          <p className="mt-2 text-2xl font-bold">
            {stats.averageBpm}
          </p>
        </div>

      </div>

    </div>
  );
}