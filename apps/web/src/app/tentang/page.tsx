"use client";

import { useState } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
    ArrowUpRight,
    Award,
    BookOpen,
    CheckCircle2,
    Code2,
    Cpu,
    Eye,
    GraduationCap,
    MapPin,
    Rocket,
    Target,
    Trophy,
    Users,
    Wrench,
} from "lucide-react";

// TODO: Pindahkan tipe & data dummy ini ke @/lib/types.ts dan @/lib/seed-data.ts
// lalu ganti dengan data asli / fetch dari data-service.ts bila sudah siap.

type ProgramCategory = "Ekstrakurikuler" | "Intrakurikuler" | "Kompetisi";

interface ProgramItem {
    id: string;
    category: ProgramCategory;
    badgeStyle: string;
    title: string;
    level: string;
    schedule: string;
    summary: string;
    highlights: string[];
    icon: LucideIcon;
    ctaLabel: string;
    ctaHref: string;
}

const PROGRAM_FILTERS: ("Semua" | ProgramCategory)[] = [
    "Semua",
    "Ekstrakurikuler",
    "Intrakurikuler",
    "Kompetisi",
];

// DUMMY STATS — ganti sesuai capaian terbaru RoboOne
const STATS = [
    { value: "25+", label: "Sekolah Mitra" },
    { value: "1.200+", label: "Siswa Binaan" },
    { value: "40+", label: "Penghargaan" },
    { value: "15+", label: "Mentor & Pelatih" },
];

const VISI =
    "Menjadi pelopor inovasi robotik bagi generasi muda berbasis IoT yang menciptakan robot cerdas, aman, dan ramah lingkungan untuk menyelesaikan permasalahan di masyarakat, baik di pedesaan maupun di perkotaan";

const MISI = [
    "Mengembangkan minat dan bakat pelajar SITP dalam bidang robotika dan Al.",
    "Menciptakan ekosistem pembelajaran robotika disekolah. ",
    "Menjadi wadah kompetisi robotik tingkat provinsi DKI Jakarta.",
    "Menjadi ajang seleksi menuju Turnamen Robotik Indonesia 2027.",
    "Menampilkan karya inovasi terbarukan dibidang robotika darl pelajar.",
    "Membangun ekosistem Robotik Sports di DKI Jakarta sebagai olah raga berbasis tehnologi",
    "Mendorong lahirnya wajah baru ekonomi kreatif di DKI Jakarta melalui inovasi dan industri robotika.",
    "Roboone berkeinginan agar bisa menanggulangi generasi muda yang berpotensi kecanduan gaged atau mobile phone yang berlebihan menjadikan fungsi manfaat yang menghasilkan karya inovasi baru.",
];

// DUMMY CORE VALUES
const CORE_VALUES: {
    title: string;
    desc: string;
    icon: LucideIcon;
}[] = [
        {
            title: "Hands-On Practice",
            desc: "Belajar langsung lewat perakitan hardware, wiring sensor, dan pengujian di arena—bukan sekadar teori di papan tulis.",
            icon: Wrench,
        },
        {
            title: "Logika & Rekayasa",
            desc: "Menumbuhkan pola pikir sistematis mulai dari algoritma dasar, mikrokontroler, hingga sistem otomatis dan IoT.",
            icon: Code2,
        },
        {
            title: "Mental Juara",
            desc: "Melatih ketangguhan, manajemen waktu, dan kerja sama tim lewat simulasi tanding serta evaluasi teknis rutin.",
            icon: Trophy,
        },
        {
            title: "Inovasi Berkelanjutan",
            desc: "Mendorong siswa menciptakan prototipe solusi untuk tantangan nyata di lingkungan sekolah maupun masyarakat.",
            icon: Rocket,
        },
    ];

const PROGRAMS: ProgramItem[] = [
    {
        id: "ekstrakurikuler",
        category: "Ekstrakurikuler",
        badgeStyle: "bg-carbon text-white",
        title: "Ekstrakurikuler Robotika",
        level: "SD / SMP / SMA / SMK",
        schedule: "1x per minggu · 90–120 menit",
        summary:
            "Program klub robotika rutin sepulang sekolah yang dirancang menyenangkan, bertahap, dan fokus pada pengerjaan proyek bersama mentor RoboOne.",
        highlights: [
            "Silabus berjenjang dari dasar mekanika hingga robot otonom",
            "Pendampingan mentor berpengalaman langsung di sekolah",
            "Praktik menggunakan kit robotika, sensor, & mikrokontroler",
            "Evaluasi berkala dan mini showcase di akhir semester",
        ],
        icon: GraduationCap,
        ctaLabel: "Ajukan Kerja Sama Ekskul",
        ctaHref: "/kontak/",
    },
    {
        id: "intrakurikuler",
        category: "Intrakurikuler",
        badgeStyle: "bg-blueprint text-white",
        title: "Intrakurikuler Robotika & Coding",
        level: "Integrasi Jam Pelajaran",
        schedule: "Semester / Tahun Ajaran",
        summary:
            "Integrasi materi robotika, logika pemrograman, dan otomasi langsung ke dalam jam pelajaran sekolah sesuai kebutuhan kurikulum maupun muatan lokal.",
        highlights: [
            "Modul ajar lengkap, lembar kerja siswa, & rubrik asesmen",
            "Pendampingan penyusunan materi kokurikuler / proyek tematik",
            "Pelatihan dan transfer ilmu untuk guru pendamping (ToT)",
            "Konsultasi kebutuhan dan penataan laboratorium robotika",
        ],
        icon: BookOpen,
        ctaLabel: "Konsultasi Kurikulum",
        ctaHref: "/kontak/",
    },
    {
        id: "kompetisi",
        category: "Kompetisi",
        badgeStyle: "bg-signal text-white",
        title: "Kompetisi Nasional & Internasional",
        level: "Reguler & Training Camp",
        schedule: "Intensif · Persiapan Kejuaraan",
        summary:
            "Program pembinaan khusus tim lomba untuk menghadapi kejuaraan regional, nasional, dan internasional—termasuk persiapan menuju ROBOONE CUP 2027.",
        highlights: [
            "Riset desain robot, optimasi mekanik, & kalibrasi sensor",
            "Pemrograman strategi otonom, kontroler, & debugging cepat",
            "Sparring/mock match sesuai regulasi resmi perlombaan",
            "Pendampingan teknis karantina hingga hari pertandingan",
        ],
        icon: Trophy,
        ctaLabel: "Lihat Jadwal & Lomba",
        ctaHref: "/kalender/",
    },
];

// DUMMY LEARNING ROADMAP
const ROADMAP_STEPS = [
    {
        step: "01",
        title: "Foundation & Mechanics",
        tag: "Pemula",
        desc: "Pengenalan logika komputasi, konstruksi mekanik dasar, pengenalan arus listrik, dan perakitan robot sederhana.",
    },
    {
        step: "02",
        title: "Electronics & Microcontroller",
        tag: "Menengah",
        desc: "Pemrograman mikrokontroler, pembacaan sensor ultrasonik/garis, driver motor, dan kontrol pergerakan terukur.",
    },
    {
        step: "03",
        title: "Autonomous & IoT System",
        tag: "Lanjutan",
        desc: "Integrasi konektivitas nirkabel, antarmuka kontrol aplikasi, logika navigasi otomatis, dan prototipe proyek nyata.",
    },
    {
        step: "04",
        title: "Pro Competition Track",
        tag: "Prestasi",
        desc: "Tunning performa tinggi, strategi arena, manajemen tim tanding, dan uji tanding kejuaraan nasional/internasional.",
    },
];

// DUMMY MILESTONES — ganti tahun & capaian sesuai riwayat asli RoboOne
const MILESTONES = [
    {
        year: "2024",
        title: "Inisiasi RoboOne (Dummy)",
        desc: "Memulai kelas pembinaan robotika berbasis proyek bagi pelajar di wilayah Jakarta Timur dan sekitarnya.",
    },
    {
        year: "2025",
        title: "Ekspansi Program Sekolah (Dummy)",
        desc: "Memperluas modul ekstrakurikuler dan mulai menyusun perangkat ajar intrakurikuler untuk jenjang SD hingga SMK.",
    },
    {
        year: "2026",
        title: "Penguatan Divisi Kompetisi (Dummy)",
        desc: "Meluncurkan jalur training camp intensif dan kurikulum IoT untuk persiapan kompetisi tingkat nasional dan global.",
    },
    {
        year: "2027",
        title: "ROBOONE CUP 2027",
        desc: "Penyelenggaraan kompetisi robotika ROBOONE CUP 2027 pada 29–30 Januari 2027 di Mall Cijantung.",
    },
];

// DUMMY TEAM — ganti nama, inisial, dan jabatan asli
const TEAM_DUMMY = [
    {
        initials: "AR",
        name: "Andi Rahman (Dummy)",
        role: "Founder & Head of Curriculum",
        specialty: "Embedded Systems & Autonomous Robotics",
    },
    {
        initials: "DN",
        name: "Dina Nuraini (Dummy)",
        role: "Academic Program Lead",
        specialty: "Intrakurikuler & Pelatihan Guru",
    },
    {
        initials: "BP",
        name: "Bima Pratama (Dummy)",
        role: "Lead Competition Coach",
        specialty: "Line Follower, Obstacle Avoider & Strategy",
    },
];

export default function TentangPage() {
    const [filter, setFilter] = useState<"Semua" | ProgramCategory>("Semua");

    const visiblePrograms =
        filter === "Semua"
            ? PROGRAMS
            : PROGRAMS.filter((p) => p.category === filter);

    return (
        <div className="bg-blueprint-light min-h-screen py-12 lg:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* HERO SECTION */}
                <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                        <div className="inline-flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                                Tentang Kami
                            </span>
                            <span className="rounded-full bg-live/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-emerald-700">
                                Akademi Robotik Indonesia
                            </span>
                        </div>

                        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-carbon sm:text-5xl">
                            Mencetak Generasi Inovator Lewat Robotika Terapan
                        </h1>

                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                            RoboOne adalah lembaga pendidikan dan pembinaan robotika yang
                            membantu pelajar, sekolah, dan tim kompetitif menguasai rekayasa
                            perangkat keras, pemrograman, hingga kesiapan tanding di level
                            nasional maupun internasional.
                        </p>

                        <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-slate-500">
                            <MapPin className="h-4 w-4 text-signal" />
                            <span>Munjul, Cipayung, Jakarta Timur · roboonegroup.com</span>
                        </div>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link
                                href="/daftar/"
                                className="inline-flex items-center gap-2 rounded-xl border-2 border-carbon bg-signal px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_0_#0F1419] transition hover:-translate-y-0.5"
                            >
                                Hubungi RoboOne
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href="/kontak/"
                                className="inline-flex items-center gap-2 rounded-xl border-2 border-carbon bg-surface px-5 py-3 text-sm font-bold text-carbon shadow-[4px_4px_0_0_#0F1419] transition hover:-translate-y-0.5 hover:bg-canvas"
                            >
                                Undang ke Sekolah
                            </Link>
                        </div>
                    </div>

                    {/* Highlight Metrics Card */}
                    {/* <div className="lg:col-span-5">
                        <div className="rounded-2xl border-2 border-carbon bg-carbon p-6 text-white shadow-[5px_5px_0_0_#FF4D1C]">
                            <div className="flex items-center justify-between border-b border-white/15 pb-4">
                                <span className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-slate-300">
                                    Snapshot Akademi
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-white">
                                    <Cpu className="h-3.5 w-3.5 text-signal" />
                                    Data Dummy
                                </span>
                            </div>

                            <div className="mt-5 grid grid-cols-2 gap-4">
                                {STATS.map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="rounded-xl border border-white/15 bg-white/5 p-4"
                                    >
                                        <p className="font-mono text-2xl font-bold text-white sm:text-3xl">
                                            {stat.value}
                                        </p>
                                        <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-300">
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div> */}
                </section>

                {/* VISI & MISI SECTION */}
                <section id="visi-misi" className="mt-16 lg:mt-20">
                    <div className="max-w-2xl">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                            Arah & Tujuan
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-carbon sm:text-4xl">
                            Visi & Misi RoboOne
                        </h2>
                    </div>

                    <div className="mt-8 grid gap-6 lg:grid-cols-12">
                        {/* Visi Card */}
                        <div className="flex flex-col justify-between rounded-2xl border-2 border-carbon bg-blueprint p-6 text-white shadow-[5px_5px_0_0_#0F1419] sm:p-8 lg:col-span-5">
                            <div>
                                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-carbon bg-signal text-white shadow-[3px_3px_0_0_#0F1419]">
                                    <Eye className="h-6 w-6" />
                                </div>
                                <p className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-slate-200">
                                    Visi
                                </p>
                                <p className="mt-3 font-display text-xl font-bold leading-snug sm:text-2xl">
                                    “{VISI}”
                                </p>
                            </div>
                            <p className="mt-6 border-t border-white/20 pt-4 font-mono text-[11px] uppercase tracking-wider text-slate-200">
                                RoboOne · Akademi Robotik Indonesia
                            </p>
                        </div>

                        {/* Misi Card */}
                        <div className="rounded-2xl border-2 border-carbon bg-surface p-6 shadow-[5px_5px_0_0_#0F1419] sm:p-8 lg:col-span-7">
                            <div className="flex items-center gap-3">
                                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-carbon bg-canvas text-carbon">
                                    <Target className="h-6 w-6 text-signal" />
                                </div>
                                <div>
                                    <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-signal">
                                        Misi
                                    </p>
                                    <h3 className="font-display text-xl font-bold text-carbon">
                                        Delapan Pilar Gerakan Kami
                                    </h3>
                                </div>
                            </div>

                            <ol className="mt-6 space-y-4">
                                {MISI.map((item, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-start gap-4 rounded-xl border-2 border-carbon bg-canvas p-4"
                                    >
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-carbon bg-carbon font-mono text-xs font-bold text-white">
                                            {String(idx + 1).padStart(2, "0")}
                                        </span>
                                        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                                            {item}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </section>

                {/* NILAI INTI (DUMMY) */}
                <section className="mt-16 lg:mt-20">
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {CORE_VALUES.map((val) => {
                            const Icon = val.icon;
                            return (
                                <div
                                    key={val.title}
                                    className="rounded-2xl border-2 border-carbon bg-surface p-5 shadow-[4px_4px_0_0_#0F1419]"
                                >
                                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-carbon bg-canvas">
                                        <Icon className="h-5 w-5 text-signal" />
                                    </div>
                                    <h3 className="mt-4 font-display text-lg font-bold text-carbon">
                                        {val.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                        {val.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* PROGRAM ROBOONE SECTION */}
                <section id="program" className="mt-16 lg:mt-20">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div className="max-w-2xl">
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                                Kurikulum & Pembinaan
                            </p>
                            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-carbon sm:text-4xl">
                                Program RoboOne
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                                Tiga jalur utama pembelajaran untuk sekolah maupun individu—mulai
                                dari pengenalan rutin hingga pembinaan kejuaraan.
                            </p>
                        </div>
                    </div>

                    {/* Filter Buttons — konsisten dengan KalenderPage */}
                    <div className="mt-6 flex flex-wrap gap-2">
                        {PROGRAM_FILTERS.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setFilter(cat)}
                                className={`cursor-pointer rounded-xl border-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition ${filter === cat
                                    ? "border-carbon bg-carbon text-white shadow-[3px_3px_0_0_#FF4D1C]"
                                    : "border-carbon bg-surface text-carbon hover:bg-canvas"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Program Cards */}
                    <div
                        className={`mt-8 grid gap-6 ${visiblePrograms.length === 1 ? "lg:grid-cols-1 max-w-3xl" : "lg:grid-cols-3"
                            }`}
                    >
                        {visiblePrograms.map((prog) => {
                            const Icon = prog.icon;
                            return (
                                <article
                                    key={prog.id}
                                    className="flex flex-col rounded-2xl border-2 border-carbon bg-surface p-6 shadow-[5px_5px_0_0_#0F1419] transition hover:-translate-y-0.5"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-carbon bg-canvas">
                                            <Icon className="h-6 w-6 text-carbon" />
                                        </div>
                                        <span
                                            className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${prog.badgeStyle}`}
                                        >
                                            {prog.category}
                                        </span>
                                    </div>

                                    <h3 className="mt-5 font-display text-xl font-bold text-carbon sm:text-2xl">
                                        {prog.title}
                                    </h3>

                                    <div className="mt-2 flex flex-wrap gap-2 font-mono text-[11px] text-slate-500">
                                        <span className="rounded-md bg-slate-200 px-2 py-0.5 font-bold text-slate-700">
                                            {prog.level}
                                        </span>
                                        <span className="py-0.5">{prog.schedule}</span>
                                    </div>

                                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                        {prog.summary}
                                    </p>

                                    <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-200 pt-5">
                                        {prog.highlights.map((h) => (
                                            <li
                                                key={h}
                                                className="flex items-start gap-2.5 text-sm text-carbon"
                                            >
                                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                                <span>{h}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <Link
                                        href={prog.ctaHref}
                                        className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-carbon bg-canvas px-4 py-2.5 text-sm font-bold text-carbon transition hover:-translate-y-0.5 hover:bg-signal hover:text-white"
                                    >
                                        {prog.ctaLabel}
                                        <ArrowUpRight className="h-4 w-4" />
                                    </Link>
                                </article>
                            );
                        })}
                    </div>
                </section>

                {/* ALUR BELAJAR / ROADMAP (DUMMY) */}
                {/* <section className="mt-16 lg:mt-20">
                    <div className="max-w-2xl">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                            Alur Pembelajaran (Dummy)
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-carbon sm:text-4xl">
                            Jenjang Kompetensi Siswa
                        </h2>
                    </div>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {ROADMAP_STEPS.map((item) => (
                            <div
                                key={item.step}
                                className="flex flex-col rounded-2xl border-2 border-carbon bg-surface p-5 shadow-[4px_4px_0_0_#0F1419]"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-2xl font-bold text-signal">
                                        {item.step}
                                    </span>
                                    <span className="rounded-full bg-slate-200 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-slate-700">
                                        {item.tag}
                                    </span>
                                </div>
                                <h3 className="mt-4 font-display text-lg font-bold text-carbon">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section> */}

                {/* MILESTONE / JEJAK PERJALANAN (DUMMY) */}
                {/* <section className="mt-16 lg:mt-20">
                    <div className="max-w-2xl">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                            Perjalanan & Target (Dummy)
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-carbon sm:text-4xl">
                            Milestone RoboOne
                        </h2>
                    </div>

                    <div className="mt-8 space-y-4">
                        {MILESTONES.map((m) => (
                            <div
                                key={m.year}
                                className="flex flex-col gap-4 rounded-2xl border-2 border-carbon bg-surface p-5 shadow-[4px_4px_0_0_#0F1419] sm:flex-row sm:items-center sm:p-6"
                            >
                                <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border-2 border-carbon bg-canvas font-mono text-lg font-bold text-carbon">
                                    {m.year}
                                </div>
                                <div className="flex-1">
                                    <h3 className="flex items-center gap-2 font-display text-lg font-bold text-carbon sm:text-xl">
                                        <Award className="h-5 w-5 text-signal" />
                                        {m.title}
                                    </h3>
                                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                                        {m.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section> */}

                {/* TIM & MENTOR (DUMMY) */}
                <section className="mt-16 lg:mt-20">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
                                Tim Pengajar (Dummy)
                            </p>
                            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-carbon sm:text-4xl">
                                Mentor & Pengembang Kurikulum
                            </h2>
                        </div>
                        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-slate-200 px-3 py-1 font-mono text-[10px] font-bold uppercase text-slate-700 sm:self-auto">
                            <Users className="h-3.5 w-3.5" />
                            Profil Sementara
                        </span>
                    </div>

                    <div className="mt-8 grid gap-6 md:grid-cols-3">
                        {TEAM_DUMMY.map((member) => (
                            <div
                                key={member.name}
                                className="flex items-start gap-4 rounded-2xl border-2 border-carbon bg-surface p-6 shadow-[4px_4px_0_0_#0F1419]"
                            >
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-carbon bg-carbon font-mono text-lg font-bold text-white shadow-[3px_3px_0_0_#FF4D1C]">
                                    {member.initials}
                                </div>
                                <div>
                                    <h3 className="font-display text-lg font-bold text-carbon">
                                        {member.name}
                                    </h3>
                                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-signal">
                                        {member.role}
                                    </p>
                                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                                        {member.specialty}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CLOSING CTA BANNER */}
                <section className="mt-16 lg:mt-20">
                    <div className="flex flex-col justify-between gap-6 rounded-2xl border-2 border-carbon bg-carbon p-8 text-white shadow-[5px_5px_0_0_#FF4D1C] lg:flex-row lg:items-center lg:p-10">
                        <div className="max-w-2xl">
                            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-signal">
                                Kolaborasi & Pendaftaran
                            </p>
                            <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                                Siap Membawa Robotika ke Sekolahmu?
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                                Diskusikan program ekstrakurikuler, integrasi intrakurikuler,
                                atau persiapkan timmu menuju ROBOONE CUP 2027 (29–30 Januari
                                2027, Mall Cijantung).
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/daftar/"
                                className="inline-flex items-center gap-2 rounded-xl border-2 border-white bg-signal px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5"
                            >
                                Daftar Sekarang
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href="/kalender/"
                                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/20"
                            >
                                Cek Kalender
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
