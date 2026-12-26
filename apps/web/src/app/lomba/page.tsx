"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { BankCard } from "@/components/BankCard";
import { CategoryExplorer } from "@/components/CategoryExplorer";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Reveal } from "@/components/Reveal";
import { getFeaturedCompetition, getSiteSettings } from "@/lib/data-service";
import { DEFAULT_COMPETITION, DEFAULT_SETTINGS } from "@/lib/seed-data";
import { formatRupiah } from "@/lib/utils";
import type { Competition, SiteSettings } from "@/lib/types";

const FAQS = [
  {
    q: "Berapa jumlah peserta dalam satu tim?",
    a: "Setiap tim terdiri dari minimal 3 peserta dari sekolah atau instansi yang sama dan maksimal 4 peserta (kecuali kategori Umum dapat bersifat komunitas/independen).",
  },
  {
    q: "Apakah peserta kategori Umum harus membawa robot sendiri?",
    a: "Tidak. Khusus kategori Umum (Robot Tarung), unit robot disediakan sepenuhnya oleh panitia ROBOONE CUP.",
  },
  {
    q: "Bagaimana cara melakukan pembayaran pendaftaran?",
    a: "Transfer ke rekening resmi Bank Jakarta UUS 72424019862 a.n. Maria Ulfa, lalu unggah bukti transfer melalui formulir pendaftaran di roboonegroup.com atau kirim ke WA Admin 0877 9499 2027.",
  },
  {
    q: "Kapan batas akhir tarif Early Bird Rp 200.000?",
    a: "Tarif Early Bird berlaku selama pendaftaran bulan Desember 2026. Mulai Januari 2027 berlaku tarif normal Rp 300.000 per tim.",
  },
];

export default function LombaPage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [competition, setCompetition] =
    useState<Competition>(DEFAULT_COMPETITION);

  useEffect(() => {
    getSiteSettings().then(setSettings);
    getFeaturedCompetition().then(setCompetition);
  }, []);

  return (
    <div>
      {/* Header Banner */}
      <section className="border-b-2 border-carbon bg-carbon text-white">
        <div className="bg-blueprint-dark">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-signal px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                Undangan Resmi Kompetisi
              </span>
              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-6xl">
                {competition.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                {competition.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-200">
                <span className="inline-flex items-center gap-2 rounded-lg border border-carbon-line bg-carbon-soft px-4 py-2">
                  <CalendarDays className="h-4 w-4 text-signal" />
                  {competition.event_date_label}
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg border border-carbon-line bg-carbon-soft px-4 py-2">
                  <MapPin className="h-4 w-4 text-signal" />
                  {competition.location}
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg border border-carbon-line bg-carbon-soft px-4 py-2">
                  <Users className="h-4 w-4 text-signal" />1 Tim ={" "}
                  {competition.team_size} Peserta
                </span>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/daftar/"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-signal bg-signal px-6 py-3 text-sm font-bold text-white shadow-[4px_4px_0_0_#FFFFFF] transition hover:-translate-y-0.5"
                >
                  Daftar Tim Sekarang
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={`https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(
                    "Halo Panitia ROBOONE CUP 2027, saya ingin meminta buku panduan teknis (rulebook) lomba."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-carbon-line bg-carbon-soft px-6 py-3 text-sm font-bold text-white transition hover:border-white"
                >
                  Minta Rulebook via WA
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="overflow-hidden rounded-2xl border-2 border-carbon-line bg-carbon-soft p-2">
                <img
                  src="/images/gallery-mall-event.svg"
                  alt="Poster arena ROBOONE CUP 2027 Mall Cijantung"
                  className="w-full rounded-xl"
                />
              </div>
              <CountdownTimer targetDate="2027-01-29T09:00:00+07:00" />
            </div>
          </div>
        </div>
      </section>

      {/* Kategori Lomba */}
      <section className="bg-blueprint-light py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              Daftar Kategori Resmi
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-carbon sm:text-4xl">
              Pilih Jenjang & Tantangan Tim Anda
            </h2>
          </Reveal>
          <div className="mt-8">
            <CategoryExplorer categories={competition.categories} />
          </div>
        </div>
      </section>

      {/* Biaya & Pembayaran */}
      <section className="border-y-2 border-carbon bg-[#EAECE6] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              Biaya & Rekening Resmi
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-carbon sm:text-4xl">
              Investasi Pendaftaran Per Tim
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border-2 border-carbon bg-carbon p-7 text-white shadow-[5px_5px_0_0_#FF4D1C]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1 font-mono text-[10px] font-bold uppercase text-white">
                <Sparkles className="h-3 w-3" />
                Early Bird
              </span>
              <p className="mt-4 font-mono text-4xl font-bold">
                {formatRupiah(competition.early_bird_fee)}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                / tim • {competition.early_bird_label}
              </p>
              <ul className="mt-5 space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-live" />
                  Maksimal 3 peserta per tim
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-live" />
                  Sertifikat resmi peserta & pembina
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-live" />
                  Unit robot disediakan untuk kategori Umum
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-carbon bg-surface p-7 shadow-[5px_5px_0_0_#0F1419]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-canvas px-3 py-1 font-mono text-[10px] font-bold uppercase text-slate-700">
                Tarif Normal
              </span>
              <p className="mt-4 font-mono text-4xl font-bold text-carbon">
                {formatRupiah(competition.normal_fee)}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                / tim • {competition.normal_label}
              </p>
              <ul className="mt-5 space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-signal" />
                  Berlaku mulai 1 Januari 2027
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-signal" />
                  Akses arena uji coba & technical meeting
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-signal" />
                  Piala & hadiah bagi pemenang tiap kategori
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4">
              <BankCard settings={settings} />
              <Link
                href="/daftar/"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-carbon bg-signal px-6 py-4 text-sm font-bold text-white shadow-[4px_4px_0_0_#0F1419] transition hover:-translate-y-0.5"
              >
                Lanjut ke Formulir Pendaftaran
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-center font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              Tanya Jawab
            </p>
            <h2 className="mt-2 text-center font-display text-3xl font-bold text-carbon">
              Informasi Penting untuk Sekolah & Pembina
            </h2>
          </Reveal>

          <div className="mt-10 space-y-4">
            {FAQS.map((item, idx) => (
              <Reveal key={idx} delay={idx * 0.05}>
                <div className="rounded-2xl border-2 border-carbon bg-canvas p-6">
                  <h3 className="font-display text-lg font-bold text-carbon">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.a}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
