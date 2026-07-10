"use client";

import { useLatestHistory } from "@/hooks/useHistory";

function formatDate(date: string) {
  const d = new Date(date);

  return d.toLocaleDateString([], {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function HistoryCard() {
  const { history } = useLatestHistory(5);

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="text-lg font-semibold">
        Recent Training
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Your latest completed sessions.
      </p>

      {history.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed p-6 text-center">

          <p className="text-slate-500">
            No training history yet.
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Complete today's training to build your history.
          </p>

        </div>
      ) : (
        <div className="mt-6 space-y-3">

          {history.map((item, index) => (
            <div
              key={index}
              className="rounded-lg border p-4"
            >
              <div className="flex items-start justify-between">

                <div>

                  <h3 className="font-semibold">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {item.direction} · {item.rhythm} · {item.bpm} BPM
                  </p>

                </div>

                <span className="text-xs text-slate-400">
                  {item.completedAt
                    ? formatDate(item.completedAt)
                    : "-"}
                </span>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}