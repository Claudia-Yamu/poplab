"use client";

import { useEffect, useState } from "react";
import { historyStorage } from "@/lib/storage/history";

const weekNames = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

export function useWeeklyProgress() {
  const [completed, setCompleted] =
    useState<boolean[]>([
      false,
      false,
      false,
      false,
      false,
      false,
      false,
    ]);

  useEffect(() => {
    const history = historyStorage.load();

    const result = [
      false,
      false,
      false,
      false,
      false,
      false,
      false,
    ];

    history.forEach((item: any) => {
      if (!item.completedAt) return;

      const day = new Date(item.completedAt).getDay();

      const index = day === 0 ? 6 : day - 1;

      result[index] = true;
    });

    setCompleted(result);
  }, []);

  const today = (() => {
    const day = new Date().getDay();

    return day === 0 ? 6 : day - 1;
  })();

  return {
    weekNames,
    completed,
    today,
  };
}