"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, MapPin, X } from "lucide-react";
import { getGalleryItems } from "@/lib/data-service";
import { DEFAULT_GALLERY } from "@/lib/seed-data";
import { formatDateIndo } from "@/lib/utils";
import type { GalleryCategory, GalleryItem } from "@/lib/types";

const FILTERS: ("Semua" | GalleryCategory)[] = [
  "Semua",
  "Kompetisi",
  "Ekskul",
  "Workshop",
  "Karya Siswa",
];

export default function GaleriPage() {
  const [items, setItems] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [filter, setFilter] = useState<"Semua" | GalleryCategory>("Semua");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    getGalleryItems().then(setItems);
  }, []);

  const visible =
    filter === "Semua" ? items : items.filter((i) => i.category === filter);

  return (
    <div className="bg-blueprint-light min-h-screen py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Dokumentasi Kegiatan
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-carbon sm:text-5xl">
            Galeri RoboOne Indonesia
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Kumpulan momen kompetisi, kelas ekstrakurikuler sekolah mitra,
            workshop persiapan lomba, dan karya robot siswa. Foto baru dapat
            diunggah langsung melalui panel CMS admin.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`cursor-pointer rounded-xl border-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition ${
                  active
                    ? "border-carbon bg-carbon text-white shadow-[3px_3px_0_0_#FF4D1C]"
                    : "border-carbon bg-surface text-carbon hover:bg-canvas"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {visible.map((item) => (
              <motion.button
                layout
                key={item.id}
                type="button"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                onClick={() => setActiveItem(item)}
                className="group cursor-pointer overflow-hidden rounded-2xl border-2 border-carbon bg-surface text-left shadow-[4px_4px_0_0_#0F1419] transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#FF4D1C]"
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-carbon bg-carbon">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block rounded-md border border-carbon/15 bg-canvas px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-signal">
                    {item.category}
                  </span>
                  <h2 className="mt-2 font-display text-lg font-bold text-carbon transition group-hover:text-signal">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.caption}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 font-mono text-[11px] text-slate-500">
                    {item.event_date && (
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5 text-signal" />
                        {formatDateIndo(item.event_date)}
                      </span>
                    )}
                    {item.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-signal" />
                        {item.location}
                      </span>
                    )}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/85 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-3xl overflow-hidden rounded-3xl border-2 border-white bg-surface shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="absolute top-3 right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-carbon bg-white text-carbon transition hover:bg-signal hover:border-signal hover:text-white"
                  aria-label="Tutup pratinjau"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="bg-carbon">
                  <img
                    src={activeItem.image_url}
                    alt={activeItem.title}
                    className="max-h-[65vh] w-full object-contain"
                  />
                </div>
                <div className="p-6">
                  <span className="rounded-md bg-signal px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-white">
                    {activeItem.category}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-carbon">
                    {activeItem.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {activeItem.caption}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
