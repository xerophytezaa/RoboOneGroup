"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import logoRoboOne from "@/app/icon.png";


const NAV_ITEMS = [
  { label: "Beranda", href: "/" },
  { label: "Edukasi", href: "/edukasi/" },
  { label: "Kalender Kegiatan", href: "/kalender/" },
  { label: "Galeri", href: "/galeri/" },
  { label: "Tentang RoboOne", href: "/tentang/" },
];

export function Navbar() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  const normalized =
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  const isActive = (href: string) => {
    const target = href === "/" ? "/" : href.replace(/\/+$/, "");
    if (target === "/") return normalized === "/";
    return normalized === target || normalized.startsWith(`${target}/`);
  };

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-carbon-line bg-carbon/95 text-white backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-signal bg-[#061F42] shadow-[2px_2px_0_0_#FF4D1C]">
            <Image
              src={logoRoboOne}
              alt="Logo RoboOne"
              width={40}
              height={40}
              className="h-full w-full rounded-[10px] object-cover"
            />
          </div>
          <div className="leading-none">
            <p className="font-display text-lg font-bold tracking-tight">
              Robo<span className="text-signal">One</span>
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
              Akademi Robotik Indonesia
            </p>
          </div>
        </Link>


        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 xl:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition ${active
                  ? "bg-carbon-soft text-signal border border-signal/50"
                  : "text-slate-300 border border-transparent hover:bg-carbon-soft hover:text-white"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/kalender/"
            className="hidden whitespace-nowrap rounded-lg border border-carbon-line bg-carbon-soft px-3.5 py-2 text-xs font-bold text-white transition hover:border-white sm:inline-flex"
          >
            Info Lomba
          </Link>
          {/* <Link
            href="/daftar/"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-signal bg-signal px-4 py-2 text-xs font-bold text-white shadow-[3px_3px_0_0_#FFFFFF] transition hover:-translate-y-0.5 hover:bg-signal-dark sm:inline-flex"
          >
            Daftar Tim
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link> */}
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-carbon-line bg-carbon-soft text-white transition hover:border-signal xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-carbon-line bg-carbon xl:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-2 px-4 py-4 sm:px-6">
              <div className="grid gap-1.5 sm:grid-cols-2">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${active
                        ? "border-2 border-signal bg-carbon-soft text-signal"
                        : "border border-carbon-line bg-carbon-soft/60 text-slate-200 hover:border-white"
                        }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-signal" />
                      )}
                    </Link>
                  );
                })}
              </div>
              <div className="grid grid-cols-2 gap-2.5 pt-2 sm:hidden">
                <Link
                  href="/lomba/"
                  className="inline-flex items-center justify-center rounded-xl border-2 border-carbon-line bg-carbon-soft py-3 text-xs font-bold text-white"
                >
                  Info Lomba
                </Link>
                {/* <Link
                  href="/daftar/"
                  className="inline-flex items-center justify-center gap-1 rounded-xl border-2 border-signal bg-signal py-3 text-xs font-bold text-white shadow-[3px_3px_0_0_#FFFFFF]"
                >
                  Daftar Tim
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link> */}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
