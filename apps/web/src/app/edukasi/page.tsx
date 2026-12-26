import Link from "next/link";
import {
    ArrowLeft,
    ArrowUpRight,
    BookOpen,
    Calendar,
    Clock,
    Cpu,
    GraduationCap,
    Trophy,
    Wrench,
} from "lucide-react";

const UPCOMING_SECTIONS = [
    {
        title: "Visi & Misi RoboOne",
        desc: "Arah, tujuan, dan nilai inti Indonesia Robotics Academy.",
        icon: Cpu,
    },
    {
        title: "Program Ekstrakurikuler",
        desc: "Pembinaan klub robotika rutin untuk jenjang SD hingga SMA/SMK.",
        icon: GraduationCap,
    },
    {
        title: "Program Intrakurikuler",
        desc: "Integrasi kurikulum robotika & coding di jam pelajaran sekolah.",
        icon: BookOpen,
    },
    {
        title: "Kompetisi Nasional & Internasional",
        desc: "Jalur pembinaan intensif tim lomba termasuk ROBOONE CUP 2027.",
        icon: Trophy,
    },
];

export default function TentangPage() {
    return (
        <div className="bg-blueprint-light min-h-screen py-12 lg:py-20">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                {/* Main Under Development Card */}
                <section className="rounded-2xl border-2 border-carbon bg-surface p-6 shadow-[6px_6px_0_0_#0F1419] sm:p-10">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-carbon bg-signal text-white shadow-[4px_4px_0_0_#0F1419]">
                            <Wrench className="h-7 w-7" />
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-md bg-carbon px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                                <Clock className="h-3.5 w-3.5 text-signal" />
                                Under Development
                            </span>
                            <span className="rounded-full bg-live/20 px-3 py-1 font-mono text-[10px] font-bold uppercase text-emerald-700">
                                Segera Hadir
                            </span>
                        </div>
                    </div>

                    <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                        Tentang RoboOne · Indonesia Robotics Academy
                    </p>
                    <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-carbon sm:text-5xl">
                        Halaman Sedang Dalam Pengembangan
                    </h1>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                        Kami sedang menyiapkan informasi lengkap seputar profil, visi & misi,
                        serta rincian program RoboOne agar tampil akurat dan mudah diakses.
                        Silakan kembali beberapa waktu lagi atau jelajahi halaman lain yang
                        sudah tersedia.
                    </p>

                    {/* Progress Bar Status */}
                    <div className="mt-8 rounded-xl border-2 border-carbon bg-canvas p-4">
                        <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider text-carbon">
                            <span>Status Halaman</span>
                            <span className="text-signal">WIP · Persiapan Konten</span>
                        </div>
                        <div className="mt-3 h-3 w-full overflow-hidden rounded-full border-2 border-carbon bg-surface">
                            <div className="h-full w-2/5 rounded-full bg-signal transition-all" />
                        </div>
                    </div>

                    {/* Preview Yang Akan Hadir */}
                    <div className="mt-8">
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                            Yang Akan Segera Tersedia
                        </p>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            {UPCOMING_SECTIONS.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.title}
                                        className="flex items-start gap-3 rounded-xl border-2 border-carbon bg-canvas p-4"
                                    >
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-carbon bg-surface">
                                            <Icon className="h-5 w-5 text-signal" />
                                        </div>
                                        <div>
                                            <h2 className="font-display text-sm font-bold text-carbon sm:text-base">
                                                {item.title}
                                            </h2>
                                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-8 flex flex-wrap gap-3 border-t-2 border-carbon/10 pt-6">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 rounded-xl border-2 border-carbon bg-surface px-5 py-3 text-sm font-bold text-carbon shadow-[4px_4px_0_0_#0F1419] transition hover:-translate-y-0.5 hover:bg-canvas"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Kembali ke Beranda
                        </Link>
                        <Link
                            href="/kalender/"
                            className="inline-flex items-center gap-2 rounded-xl border-2 border-carbon bg-blueprint px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_0_#0F1419] transition hover:-translate-y-0.5"
                        >
                            <Calendar className="h-4 w-4" />
                            Lihat Kalender
                        </Link>
                        <Link
                            href="/daftar/"
                            className="inline-flex items-center gap-2 rounded-xl border-2 border-carbon bg-signal px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_0_#0F1419] transition hover:-translate-y-0.5"
                        >
                            Daftar ROBOONE CUP
                            <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </div>
                </section>

                {/* Footer Note */}
                <p className="mt-6 text-center font-mono text-xs text-slate-500">
                    roboonegroup.com · Ciracas, Jakarta Timur · Butuh info cepat?{" "}
                    <Link
                        href="/kontak/"
                        className="font-bold text-signal underline underline-offset-4 hover:text-carbon"
                    >
                        Hubungi kami
                    </Link>
                </p>
            </div>
        </div>
    );
}
