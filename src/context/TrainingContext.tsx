"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { generateTraining } from "@/engine/generateTraining";
import { recordTraining } from "@/engine/history/recorder";
import {
  trainingStorage,
  StoredTraining,
} from "@/lib/storage/training";

type TrainingContextValue = {
  training: any;
  completed: boolean;

  regenerate: () => void;
  complete: () => void;
};

const TrainingContext =
  createContext<TrainingContextValue | null>(
    null
  );

export function TrainingProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [training, setTraining] =
    useState<any>(null);

  const [completed, setCompleted] =
    useState(false);

  useEffect(() => {
    const stored =
      trainingStorage.load();

    if (
      stored &&
      trainingStorage.isToday()
    ) {
      setTraining(stored.training);
      setCompleted(stored.completed);

      return;
    }

    const next =
      generateTraining();

    trainingStorage.save(next);

    setTraining(next);
    setCompleted(false);
  }, []);

  function regenerate() {
    const next =
      generateTraining();

    trainingStorage.save(next);

    setTraining(next);

    setCompleted(false);
  }

  function complete() {
    if (!training) return;

    recordTraining(training);

    trainingStorage.complete();

    setCompleted(true);
  }

  return (
    <TrainingContext.Provider
      value={{
        training,
        completed,
        regenerate,
        complete,
      }}
    >
      {children}
    </TrainingContext.Provider>
  );
}

export function useTrainingContext() {
  const ctx =
    useContext(TrainingContext);

  if (!ctx) {
    throw new Error(
      "TrainingProvider missing."
    );
  }

  return ctx;
}