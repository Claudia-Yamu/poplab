"use client";

interface PracticeHeaderProps {
  movement: string;
  direction: string;
  rhythm: string;
  bpm: number;
}

export default function PracticeHeader({
  movement,
  direction,
  rhythm,
  bpm,
}: PracticeHeaderProps) {
  return (
    <div className="rounded-xl bg-black p-6 text-white">

      <p className="text-sm text-slate-300">
        Practice Mode
      </p>

      <h2 className="mt-3 text-4xl font-bold">
        {movement}
      </h2>

      <div className="mt-5 flex flex-wrap gap-2">

        <span className="rounded-full bg-white/10 px-3 py-1 text-sm">
          {direction}
        </span>

        <span className="rounded-full bg-white/10 px-3 py-1 text-sm">
          {rhythm}
        </span>

        <span className="rounded-full bg-white/10 px-3 py-1 text-sm">
          {bpm} BPM
        </span>

      </div>

    </div>
  );
}