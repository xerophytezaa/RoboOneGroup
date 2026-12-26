"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Cpu, ShieldCheck, Trophy, Users } from "lucide-react";
import type { CompetitionCategory, LevelCode } from "@/lib/types";

const LEVELS: { code: LevelCode; label: string; badge: string }[] = [
  { code: "SD", label: "SD/MI (Kelas 4–6)", badge: "3 Kategori" },
  { code: "SMP", label: "SMP/MTs", badge: "5 Kategori" },
  { code: "SMA", label: "SMA/MA", badge: "4 Kategori" },
  { code: "UMUM", label: "Umum", badge: "Robot Panitia" },
];

export function CategoryExplorer({
  categories,
}: {
  categories: CompetitionCategory[];
}) {
  const [selected, setSelected] = useState<LevelCode>("SD");

  const filtered = categories.filter((c) => c.level_code === selected);

  return (
    <div>
      {/* Animated Tab Switcher */}
      <div className="flex flex-wrap gap-2 rounded-2xl border-2 border-carbon bg-surface p-2">
        {LEVELS.map((level) => {
          const active = selected === level.code;
          const count = categories.filter(
            (c) => c.level_code === level.code
          ).length;
          return (
            <button
              key={level.code}
              type="button"
              onClick={() => setSelected(level.code)}
              className={`relative flex-1 min-w-[140px] cursor-pointer rounded-xl px-4 py-3 text-left transition ${
                active ? "text-white" : "text-carbon hover:bg-canvas"
              }`}
            >
              {active && (
                <motion.div
                  layoutId="level-tab-pill"
                  className="absolute inset-0 rounded-xl bg-carbon"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex flex-col">
                <span className="font-display text-sm font-bold sm:text-base">
                  {level.label}
                </span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                    active ? "text-signal" : "text-slate-500"
                  }`}
                >
                  {level.code === "UMUM"
                    ? `${count} Kategori • Robot Panitia`
                    : `${count} Kategori`}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Category Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((cat, idx) => (
            <div
              key={cat.id}
              className="group flex flex-col justify-between rounded-2xl border-2 border-carbon bg-surface p-6 shadow-[4px_4px_0_0_#0F1419] transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#FF4D1C]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-signal">
                    {String(idx + 1).padStart(2, "0")} // {cat.level_code}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-canvas text-carbon transition group-hover:border-signal group-hover:bg-signal group-hover:text-white">
                    {cat.level_code === "UMUM" ? (
                      <ShieldCheck className="h-4 w-4" />
                    ) : idx % 2 === 0 ? (
                      <Cpu className="h-4 w-4" />
                    ) : (
                      <Trophy className="h-4 w-4" />
                    )}
                  </div>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-carbon">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {cat.note ||
                    "Kategori lomba resmi ROBOONE CUP 2027 dengan penjurian standar kompetisi."}
                </p>
                {cat.level_code === "UMUM" && (
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-live/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Robot disediakan panitia
                  </span>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">
                  <Users className="h-3.5 w-3.5" />3 Peserta / Tim
                </span>
                <Link
                  href={`/daftar/?level=${cat.level_code}&category=${encodeURIComponent(
                    cat.name
                  )}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-carbon transition group-hover:text-signal"
                >
                  Daftar
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
