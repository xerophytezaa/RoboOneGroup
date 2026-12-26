"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function calcTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: false,
  };
}

export function CountdownTimer({
  targetDate = "2027-01-29T09:00:00+07:00",
}: {
  targetDate?: string;
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calcTimeLeft(targetDate));
    const timer = window.setInterval(() => {
      setTimeLeft(calcTimeLeft(targetDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: "HARI", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "JAM", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "MENIT", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "DETIK", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <div className="rounded-xl border border-carbon-line bg-carbon-soft/90 p-4 backdrop-blur-sm">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
          <span className="h-2 w-2 rounded-full bg-live animate-pulse" />
          Hitung Mundur Kick-Off
        </span>
        <span className="font-mono text-[10px] text-signal">29 JAN 2027</span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {units.map((u) => (
          <div
            key={u.label}
            className="rounded-lg border border-carbon-line bg-carbon px-2 py-2.5 text-center"
          >
            <div className="font-mono text-2xl font-bold tabular-nums text-white sm:text-3xl">
              {u.value}
            </div>
            <div className="mt-0.5 font-mono text-[9px] tracking-[0.18em] text-slate-400">
              {u.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
