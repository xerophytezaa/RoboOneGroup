"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import logoRoboOne from "@/app/icon.png";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Sparkles,
  Trophy,
  UserCheck,
  Users,
  Bot,
  Car,
  Globe,
  Mail,
  Medal,
  Swords,
  Tent,
  Wifi,
  Import,
} from "lucide-react";
import { BankCard } from "@/components/BankCard";
import { CategoryExplorer } from "@/components/CategoryExplorer";
import { CountdownTimer } from "@/components/CountdownTimer";
import { MarqueeTicker } from "@/components/MarqueeTicker";
import { Reveal } from "@/components/Reveal";
import {
  getCalendarEvents,
  getFeaturedCompetition,
  getGalleryItems,
  getSiteSettings,
} from "@/lib/data-service";
import {
  DEFAULT_CALENDAR,
  DEFAULT_COMPETITION,
  DEFAULT_GALLERY,
  DEFAULT_SETTINGS,
  PROGRAMS,
} from "@/lib/seed-data";
import {
  formatRupiah,
  formatShortDateIndo,
  getActivePricing,
} from "@/lib/utils";
import type {
  CalendarEvent,
  Competition,
  GalleryItem,
  SiteSettings,
} from "@/lib/types";

type CalendarPosterItem = {
  number: string;
  month: string;
  title: string;
  location?: string;
  datePill?: string;
  badge?: {
    text: string;
    position: "left" | "right";
    variant: "navy" | "orange";
  };
  theme: "orange-top" | "navy-bottom" | "orange-bottom";
  tilt?: string;
  icon:
  | "trophy"
  | "bot"
  | "soccer"
  | "grad"
  | "sumo"
  | "tent"
  | "medal"
  | "fighter"
  | "wifi-car"
  | "globe"
  | "tarung"
  | "award";
};

const CALENDAR_2027: CalendarPosterItem[] = [
  {
    number: "01",
    month: "JANUARI",
    title: "RoboCup Indonesia 2027",
    location: "Mall Cijantung",
    datePill: "29–30 Januari 2027",
    badge: { text: "UTAMA", position: "left", variant: "navy" },
    theme: "orange-top",
    tilt: "lg:-rotate-1",
    icon: "trophy",
  },
  {
    number: "02",
    month: "FEBRUARI",
    title: "Workshop Coding & Robot Walker untuk SD",
    badge: { text: "WORKSHOP", position: "left", variant: "orange" },
    theme: "navy-bottom",
    icon: "bot",
  },
  {
    number: "03",
    month: "MARET",
    title: "Liga Robot Soccer Antar Sekolah",
    theme: "navy-bottom",
    icon: "soccer",
  },
  {
    number: "04",
    month: "APRIL",
    title: "Indonesia Robotik Games 2027",
    datePill: "2–3 April 2027",
    theme: "orange-top",
    tilt: "lg:-rotate-1",
    icon: "grad",
  },
  {
    number: "05",
    month: "MEI",
    title: "Depok Robotik Championship",
    location: "Depok Town Square",
    datePill: "28–29 Mei 2027",
    badge: { text: "TENTATIF", position: "left", variant: "navy" },
    theme: "orange-top",
    icon: "sumo",
  },
  {
    number: "06",
    month: "JUNI",
    title: "Liburan Camp Robotik Anak",
    theme: "navy-bottom",
    icon: "tent",
  },
  {
    number: "07",
    month: "JULI",
    title: "National Robotic Competition 2027",
    datePill: "2–3 Juli 2027",
    badge: { text: "NASIONAL", position: "right", variant: "navy" },
    theme: "orange-top",
    tilt: "lg:-rotate-1",
    icon: "medal",
  },
  {
    number: "08",
    month: "AGUSTUS",
    title: "Indonesia Robo Fighter",
    location: "Taman Mini Indonesia",
    datePill: "27–28 Agustus 2027",
    theme: "orange-top",
    icon: "fighter",
  },
  {
    number: "09",
    month: "SEPTEMBER",
    title: "Wifi Car Challenge & Coding Competition",
    theme: "navy-bottom",
    icon: "wifi-car",
  },
  {
    number: "10",
    month: "OKTOBER",
    title: "International Robotic Games",
    datePill: "30–31 Oktober 2027",
    badge: { text: "INTERNASIONAL", position: "right", variant: "navy" },
    theme: "orange-top",
    tilt: "lg:rotate-1",
    icon: "globe",
  },
  {
    number: "11",
    month: "NOVEMBER",
    title: "Pameran Karya & Robot Tarung Umum",
    theme: "navy-bottom",
    icon: "tarung",
  },
  {
    number: "12",
    month: "DESEMBER",
    title: "Grand Final RoboOne & Awarding Night",
    badge: { text: "GRAND FINAL", position: "left", variant: "navy" },
    theme: "orange-bottom",
    tilt: "lg:rotate-1",
    icon: "award",
  },
];

function CalendarItemIcon({
  icon,
  className,
}: {
  icon: CalendarPosterItem["icon"];
  className: string;
}) {
  switch (icon) {
    case "trophy":
    case "award":
      return <Trophy className={className} />;
    case "bot":
    case "sumo":
    case "tarung":
      return <Bot className={className} />;
    case "grad":
      return <GraduationCap className={className} />;
    case "tent":
      return <Tent className={className} />;
    case "medal":
      return <Medal className={className} />;
    case "fighter":
      return <Swords className={className} />;
    case "globe":
      return <Globe className={className} />;
    case "wifi-car":
      return (
        <span className="relative flex items-center justify-center">
          <Wifi className={`absolute -top-2 h-3 w-3 ${className}`} />
          <Car className={`mt-1.5 h-4 w-4 ${className}`} />
        </span>
      );
    case "soccer":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <polygon points="12 7.5 16 10.4 14.5 15.2 9.5 15.2 8 10.4" />
          <path d="M12 3v4.5M16 10.4l4.5-1.5M14.5 15.2l3 4M9.5 15.2l-3 4M8 10.4L3.5 8.9" />
        </svg>
      );
  }
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}


export default function HomePage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [competition, setCompetition] =
    useState<Competition>(DEFAULT_COMPETITION);
  const [calendar, setCalendar] = useState<CalendarEvent[]>(DEFAULT_CALENDAR);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);

  useEffect(() => {
    getSiteSettings().then(setSettings);
    getFeaturedCompetition().then(setCompetition);
    getCalendarEvents().then(setCalendar);
    getGalleryItems().then(setGallery);
  }, []);

  const pricing = getActivePricing(competition);
  const s = DEFAULT_SETTINGS;

  return (
    <div>
      {/* 1. HERO SECTION — Dark Industrial Chassis Aesthetic */}
      <section className="relative overflow-hidden bg-carbon text-white">
        <div className="bg-blueprint-dark">
          <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 pt-8 pb-12 sm:px-6 md:pt-10 md:pb-14 lg:grid-cols-12 lg:px-8 lg:pt-10 lg:pb-14">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              {/* <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 rounded-full border border-signal/50 bg-signal/15 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-signal"
              >
                <span className="h-2 w-2 rounded-full bg-live animate-pulse" />
                {pricing.isEarlyBird
                  ? "Early Bird Dibuka • Desember 2026"
                  : "Pendaftaran ROBOONE CUP 2027 Dibuka"}
              </motion.div> */}

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="mt-0 font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-[64px] "
              >
                Rakit Robot.
                <br />
                Tulis Kode.
                <br />
                <span className="text-signal">Taklukkan Arena.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                <strong className="text-white">
                  RoboOne Indonesia Robotics Academy
                </strong>{" "}
                — lembaga pendidikan dan pengembangan robotika terapan yang
                berkomitmen mencetak talenta teknologi Indonesia melalui program
                sekolah, pelatihan STEM, dan pembinaan kompetisi berstandar
                nasional hingga internasional.
              </motion.p>

              {/* Key Event Meta Chips */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="mt-7 flex flex-wrap gap-3 text-xs font-medium text-slate-200"
              >
                <span className="inline-flex items-center gap-2 rounded-lg border border-carbon-line bg-carbon-soft px-3.5 py-2">
                  <GraduationCap className="h-4 w-4 text-signal" />
                  {/* {competition.event_date_label} */}
                  Ekstrakurikuler
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg border border-carbon-line bg-carbon-soft px-3.5 py-2">
                  <BookOpen className="h-4 w-4 text-signal" />
                  {/* {competition.location} */}
                  Intrakurikuler
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg border border-carbon-line bg-carbon-soft px-3.5 py-2">
                  <UserCheck className="h-4 w-4 text-signal" />
                  {/* {competition.team_size} Peserta */}
                  Private Mentoring
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg border border-carbon-line bg-carbon-soft px-3.5 py-2">
                  <Trophy className="h-4 w-4 text-signal" />
                  {/* {competition.event_date_label} */}
                  Kompetisi Nasional & Internasional
                </span>
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <Link
                  href={`https://wa.me/${s.whatsapp_number}?text=${encodeURIComponent(
                    "Halo Admin RoboOne Indonesia, saya ingin bertanya tentang program kerja sama dengan RoboOne."
                  )}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-signal bg-signal px-7 py-3.5 text-sm font-bold text-white shadow-[4px_4px_0_0_#FFFFFF] transition hover:-translate-y-0.5 hover:bg-signal-dark"
                >
                  Hubungi RoboOne
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/kalender/"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-carbon-line bg-carbon-soft px-7 py-3.5 text-sm font-bold text-white transition hover:border-white"
                >
                  Lihat Event Kompetisi
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>

            {/* Right Visual + Live Countdown */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="space-y-4 lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-2xl border-2 border-carbon-line bg-carbon-soft p-2 shadow-[8px_8px_0_0_#FF4D1C]">
                <motion.img
                  src="/images/hero-robotics.svg"
                  alt="Ilustrasi teknis robot otonom RoboOne Indonesia"
                  className="h-auto w-full rounded-xl"
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="mt-2 flex items-center justify-between px-2 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  <span>Unit // R1-CHAMP</span>
                  <span className="text-signal">
                    {formatRupiah(pricing.fee)} / tim ({pricing.tier})
                  </span>
                </div>
              </div>

              <CountdownTimer targetDate="2027-01-29T09:00:00+07:00" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. RUNNING MARQUEE TICKER */}
      <MarqueeTicker />

      {/* 3. COMPANY PROFILE & PROGRAM AKADEMI */}
      <section className="bg-blueprint-light py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                  01 // Tentang RoboOne Indonesia
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-carbon sm:text-5xl">
                  Belajar Robotik Nyata,
                  <br />
                  Bukan Sekadar Teori.
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
                Berbasis di{" "}
                <strong className="text-carbon">{settings.address}</strong>,
                RoboOne mendampingi sekolah dan komunitas dalam membangun
                ekosistem robotika, coding, dan rekayasa teknologi sejak usia
                dini hingga siap bersaing di arena nasional.
              </p>
            </div>
          </Reveal>

          {/* Metrics Strip */}
          {/* <Reveal delay={0.1}>
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { value: "4", label: "Jenjang Kompetisi", sub: "SD • SMP • SMA • Umum" },
                { value: "13", label: "Kategori Lomba", sub: "ROBOONE CUP 2027" },
                { value: "3", label: "Peserta / Tim", sub: "Format Kolaborasi" },
                { value: "2027", label: "Edisi Kejuaraan", sub: "Mall Cijantung" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border-2 border-carbon bg-surface p-5 shadow-[4px_4px_0_0_#0F1419]"
                >
                  <p className="font-mono text-3xl font-bold text-signal sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-carbon">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </Reveal> */}

          {/* Program Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PROGRAMS.map((prog, idx) => (
              <Reveal key={prog.index} delay={idx * 0.06}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border-2 border-carbon bg-surface p-7 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#0F1419]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-signal">
                        PROGRAM {prog.index}
                      </span>
                      <span className="rounded-full border border-slate-200 bg-canvas px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                        {prog.audience}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-carbon">
                      {prog.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {prog.description}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-4">
                    {prog.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-canvas px-2.5 py-1 text-xs font-semibold text-carbon"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-signal" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ROBOONE CUP 2027 — CATEGORY EXPLORER */}
      <section className="border-y-2 border-carbon bg-[#EAECE6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                  02 // Event Utama
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-carbon sm:text-5xl">
                  Kategori {competition.title}
                </h2>
              </div>
              <Link
                href="/lomba/"
                className="inline-flex items-center gap-2 self-start rounded-xl border-2 border-carbon bg-surface px-5 py-2.5 text-sm font-bold text-carbon shadow-[3px_3px_0_0_#0F1419] transition hover:-translate-y-0.5 lg:self-auto"
              >
                Info Teknis & Biaya Lengkap
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10">
            <CategoryExplorer categories={competition.categories} />
          </div>

          {/* Pricing + Bank Highlight Row */}
          <Reveal delay={0.1}>
            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="relative rounded-2xl border-2 border-carbon bg-carbon p-6 text-white shadow-[5px_5px_0_0_#FF4D1C]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3" />
                    Early Bird
                  </span>
                  <p className="mt-4 font-mono text-3xl font-bold sm:text-4xl">
                    {formatRupiah(competition.early_bird_fee)}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    per tim (3 peserta) • {competition.early_bird_label}
                  </p>
                  <Link
                    href="/daftar/"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-signal hover:underline"
                  >
                    Amankan Slot Early Bird
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="rounded-2xl border-2 border-carbon bg-surface p-6 shadow-[5px_5px_0_0_#0F1419]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-canvas px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-700">
                    Tarif Normal
                  </span>
                  <p className="mt-4 font-mono text-3xl font-bold text-carbon sm:text-4xl">
                    {formatRupiah(competition.normal_fee)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    per tim (3 peserta) • {competition.normal_label}
                  </p>
                  <p className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                    <Trophy className="h-4 w-4 text-signal" />
                    Sertifikat & Piala Juara Resmi
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <BankCard settings={settings} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. KALENDER KEGIATAN PREVIEW */}
      <section className="border-t-2 border-carbon bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Bar Judul Section */}
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                  03 // Agenda &amp; Jadwal
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-carbon sm:text-4xl">
                  Kalender Kegiatan RoboOne
                </h2>
              </div>
              <Link
                href="/kalender/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-carbon transition hover:text-signal"
              >
                Lihat Semua Jadwal
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Board Poster Landscape */}
          <Reveal delay={0.08}>
            <div className="relative mt-8 overflow-hidden rounded-3xl border-2 border-carbon bg-[#091E3E] text-white shadow-[8px_8px_0_0_#0F1419]">
              {/* Dekorasi Blueprint / Circuit Background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_12%,rgba(255,99,20,0.18),transparent_32%),radial-gradient(circle_at_88%_20%,rgba(59,130,246,0.14),transparent_34%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,#3b82f6_1px,transparent_1px),linear-gradient(to_bottom,#3b82f6_1px,transparent_1px)] [background-size:42px_42px]"
              />
              {/* Watermark Tahun Besar */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-8 left-6 font-display text-[140px] font-black leading-none tracking-tighter text-white/[0.04] sm:text-[210px] lg:left-1/3"
              >
                2027
              </span>

              <div className="relative p-6 sm:p-8 lg:p-10">
                {/* HEADER POSTER LANDSCAPE */}
                <div className="flex flex-col gap-6 border-b border-white/15 pb-7 lg:flex-row lg:items-center lg:justify-between">
                  {/* Kiri: Logo RoboOne */}
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#FF6314] bg-[#061F42] shadow-[4px_4px_0_0_#FF6314]">
                      <Image
                        src={logoRoboOne}
                        alt="Logo RoboOne Akademi Robotik Indonesia"
                        width={40}
                        height={40}
                        className="h-full w-full rounded-[10px] object-cover"
                      />
                    </div>
                    <div className="leading-tight">
                      <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                        ROBO<span className="text-[#FF6314]">ONE</span>
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-slate-200 sm:text-sm">
                        Akademi Robotik Indonesia
                      </p>
                    </div>
                  </div>

                  {/* Kanan: Judul Kalender Kegiatan 2027 */}
                  <div className="lg:text-right">
                    <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                      <h3 className="font-display text-3xl font-black uppercase leading-none tracking-tight sm:text-4xl lg:text-[42px]">
                        <span className="text-white">Kalender</span>{" "}
                        <span className="text-[#FF6314]">Kegiatan</span>
                      </h3>
                      <span className="inline-flex items-center rounded-full bg-[#FF6314] px-4 py-1 font-display text-xl font-black tracking-wide text-white shadow-[3px_3px_0_0_rgba(0,0,0,0.35)] sm:text-2xl">
                        2027
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs font-semibold tracking-wide text-slate-200 sm:text-sm">
                      RoboOne Akademi Indonesia{" "}
                      <span className="mx-1 text-[#FF6314]">|</span> CV Surya
                      Sinergis Indonesia
                    </p>
                  </div>
                </div>

                {/* GRID 12 BULAN — LANDSCAPE (4 kolom × 3 baris di desktop) */}
                <div className="mt-9 grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {CALENDAR_2027.map((item) => {
                    const isOrangeTop = item.theme === "orange-top";
                    const isOrangeBottom = item.theme === "orange-bottom";

                    const topBg = isOrangeTop
                      ? "bg-[#FF6314] text-white"
                      : "bg-white text-[#0B2142]";
                    const bottomBg = isOrangeTop
                      ? "bg-white text-[#0B2142]"
                      : isOrangeBottom
                        ? "bg-[#FF6314] text-white"
                        : "bg-[#142F59] text-white";
                    const monthText = isOrangeTop
                      ? "text-white"
                      : "text-[#0B2142]";
                    const numText = isOrangeTop
                      ? "text-white"
                      : "text-[#FF6314]";
                    const iconCircle = isOrangeTop
                      ? "bg-white text-[#FF6314]"
                      : "bg-[#0B2142] text-white";

                    return (
                      <div
                        key={item.number}
                        className={`group relative flex h-full flex-col transition duration-300 hover:z-10 hover:-translate-y-1 hover:rotate-0 ${item.tilt ?? ""
                          }`}
                      >
                        {/* Floating Badge */}
                        {item.badge && (
                          <span
                            className={`absolute -top-3 z-20 rounded-full border border-white/80 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md ${item.badge.position === "right"
                              ? "right-3 rotate-2"
                              : "left-3 -rotate-2"
                              } ${item.badge.variant === "orange"
                                ? "bg-[#FF6314]"
                                : "bg-[#091E3E]"
                              }`}
                          >
                            {item.badge.text}
                          </span>
                        )}

                        {/* Card Body */}
                        <div className="flex h-full flex-col overflow-hidden rounded-2xl shadow-[0_10px_24px_rgba(0,0,0,0.35)] ring-1 ring-white/15">
                          {/* Bagian Atas: Angka Bulan + Nama Bulan + Ikon */}
                          <div
                            className={`flex items-center justify-between gap-2 px-4 pt-4 pb-3 ${topBg}`}
                          >
                            <div className="leading-none">
                              <span
                                className={`block font-display text-3xl font-black tracking-tight sm:text-[34px] ${numText}`}
                              >
                                {item.number}
                              </span>
                              <span
                                className={`mt-1 block text-[11px] font-extrabold uppercase tracking-[0.06em] ${monthText}`}
                              >
                                {item.month}
                              </span>
                            </div>

                            <div
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-sm ${iconCircle}`}
                            >
                              <CalendarItemIcon
                                icon={item.icon}
                                className="h-5 w-5"
                              />
                            </div>
                          </div>

                          {/* Bagian Bawah: Judul Kegiatan, Lokasi, Pill Tanggal */}
                          <div
                            className={`flex flex-1 flex-col justify-between px-4 py-3.5 ${bottomBg}`}
                          >
                            <div>
                              <h4 className="font-display text-sm font-extrabold leading-snug sm:text-[15px]">
                                {item.title}
                              </h4>
                              {item.location && (
                                <p
                                  className={`mt-1 text-xs font-medium ${isOrangeTop
                                    ? "text-slate-600"
                                    : "text-white/90"
                                    }`}
                                >
                                  {item.location}
                                </p>
                              )}
                            </div>

                            {item.datePill && (
                              <span className="mt-3 inline-flex w-fit items-center rounded-full bg-[#FFE033] px-3 py-1 text-[11px] font-extrabold leading-none text-[#0B2142] shadow-sm">
                                {item.datePill}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* FOOTER KONTAK & ALAMAT */}
                <div className="mt-10 border-t-2 border-[#FF6314] pt-5">
                  <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-semibold text-white sm:text-sm">
                    <a
                      href="https://instagram.com/robooneakademi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition hover:text-[#FF6314]"
                    >
                      <InstagramIcon className="h-4 w-4 text-slate-300" />
                      @robooneakademi
                    </a>
                    <a
                      href="https://instagram.com/robocup_indonesia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition hover:text-[#FF6314]"
                    >
                      <InstagramIcon className="h-4 w-4 text-slate-300" />
                      @robocup_indonesia
                    </a>
                    <a
                      href="mailto:robooneakademi@gmail.com"
                      className="inline-flex items-center gap-1.5 transition hover:text-[#FF6314]"
                    >
                      <Mail className="h-4 w-4 text-slate-300" />
                      robooneakademi@gmail.com
                    </a>
                    <a
                      href="https://roboonegroup.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-[#FF6314] transition hover:underline"
                    >
                      <Globe className="h-4 w-4" />
                      roboonegroup.com
                    </a>
                  </div>
                  <p className="mt-3 text-center text-[11px] font-medium text-slate-300 sm:text-xs">
                    Jln. Jankes AD RT 08/02 No. 103, Kelurahan Munjul, Kec.
                    Cipayung, Jakarta Timur 13850
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>


      {/* 6. GALERI PREVIEW */}
      <section className="bg-blueprint-light border-t-2 border-carbon py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                  04 // Dokumentasi
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-carbon sm:text-4xl">
                  Galeri Kegiatan & Arena
                </h2>
              </div>
              <Link
                href="/galeri/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-carbon hover:text-signal"
              >
                Buka Galeri Lengkap
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.slice(0, 6).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <Link
                  href="/galeri/"
                  className="group block overflow-hidden rounded-2xl border-2 border-carbon bg-surface shadow-[4px_4px_0_0_#0F1419] transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#FF4D1C]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-carbon bg-carbon">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="inline-block rounded-md border border-carbon/15 bg-canvas px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-signal">
                      {item.category}
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold text-carbon group-hover:text-signal transition">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                      {item.caption}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA BANNER */}
      {/* <section className="border-t-2 border-carbon bg-carbon text-white">
        <div className="bg-blueprint-dark">
          <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
            <Reveal>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-signal">
                Siap Bertanding di Mall Cijantung?
              </span>
              <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Daftarkan Tim Sekolahmu Sebelum Kuota Early Bird Penuh!
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm text-slate-300 sm:text-base">
                1 tim terdiri dari 3 peserta. Terbuka untuk tingkat SD/MI (Kelas
                4–6), SMP/MTs, SMA/MA, dan kategori Umum Robot Tarung.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/daftar/"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-signal bg-signal px-8 py-4 text-base font-bold text-white shadow-[5px_5px_0_0_#FFFFFF] transition hover:-translate-y-0.5"
                >
                  Isi Formulir Pendaftaran
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
                <a
                  href={`https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(
                    "Halo Admin RoboOne Indonesia, saya ingin meminta informasi teknis ROBOONE CUP 2027."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-carbon-line bg-carbon-soft px-8 py-4 text-base font-bold text-white transition hover:border-white"
                >
                  Hubungi WA {settings.whatsapp_display}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section> */}
    </div>
  );
}
