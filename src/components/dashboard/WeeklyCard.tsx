"use client";

import { useWeeklyProgress } from "@/hooks/useWeeklyProgress";

export default function WeeklyCard() {
  const {
    weekNames,
    completed,
    today,
  } = useWeeklyProgress();

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="text-lg font-semibold">
        📅Weekly Progress
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Complete one training every day.
      </p>

      <div className="mt-5 grid grid-cols-7 gap-2">

        {weekNames.map((day, index) => {
          const isToday = today === index;

          return (
            <div
              key={day}
              className={[
                "rounded-lg border p-2 text-center transition",

                isToday
                  ? "border-black bg-black text-white"
                  : "bg-slate-50",
              ].join(" ")}
            >
              <p className="text-xs">
                {day}
              </p>

              <p className="mt-2 text-lg">
                {completed[index]
                  ? "✅"
                  : isToday
                  ? "●"
                  : "○"}
              </p>

            </div>
          );
        })}

      </div>

    </div>
  );
}