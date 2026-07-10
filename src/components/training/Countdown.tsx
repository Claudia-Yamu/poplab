"use client";

import { useEffect, useState } from "react";

interface CountdownProps {
  onFinish: () => void;
}

export default function Countdown({
  onFinish,
}: CountdownProps) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count <= 0) {
      const timeout = setTimeout(() => {
        onFinish();
      }, 500);

      return () => clearTimeout(timeout);
    }

    const timer = setTimeout(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, onFinish]);

  return (
    <div className="rounded-xl border bg-slate-100 p-8 text-center">

      <p className="text-sm text-slate-500">
        Get Ready
      </p>

      <div className="mt-4 text-7xl font-bold">
        {count > 0 ? count : "GO!"}
      </div>

    </div>
  );
}