import Link from "next/link";
import Image from "next/image";
import logoRoboOne from "@/app/icon.png"
import {
  ArrowUpRight,
  Bot,
  Car,
  Globe,
  GraduationCap,
  Mail,
  Medal,
  Swords,
  Tent,
  Trophy,
  Wifi,
} from "lucide-react";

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

function CalendarItemIcon({ icon }: { icon: CalendarPosterItem["icon"] }) {
  switch (icon) {
    case "trophy":
    case "award":
      return <Trophy className="h-5 w-5" />;
    case "bot":
    case "sumo":
    case "tarung":
      return <Bot className="h-5 w-5" />;
    case "grad":
      return <GraduationCap className="h-5 w-5" />;
    case "tent":
      return <Tent className="h-5 w-5" />;
    case "medal":
      return <Medal className="h-5 w-5" />;
    case "fighter":
      return <Swords className="h-5 w-5" />;
    case "globe":
      return <Globe className="h-5 w-5" />;
    case "wifi-car":
      return (
        <span className="relative flex items-center justify-center">
          <Wifi className="absolute -top-2 h-3 w-3" />
          <Car className="mt-1.5 h-4 w-4" />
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
          className="h-5 w-5"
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

export default function KalenderPage() {
  return (
    <div className="bg-blueprint-light min-h-screen py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bar Judul Halaman */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
              Jadwal &amp; Agenda
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-carbon sm:text-5xl">
              Kalender Kegiatan RoboOne
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Pantau seluruh agenda kompetisi, workshop, pameran karya, hingga
              grand final RoboOne sepanjang tahun 2027.
            </p>
          </div>
          <Link
            href="/daftar/"
            className="inline-flex items-center gap-2 self-start rounded-xl border-2 border-carbon bg-signal px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_0_#0F1419] transition hover:-translate-y-0.5 md:self-auto"
          >
            Daftar ROBOONE CUP
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Board Poster Landscape */}
        <div className="relative mt-10 overflow-hidden rounded-3xl border-2 border-carbon bg-[#091E3E] text-white shadow-[8px_8px_0_0_#0F1419]">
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
                  <h2 className="font-display text-3xl font-black uppercase leading-none tracking-tight sm:text-4xl lg:text-[42px]">
                    <span className="text-white">Kalender</span>{" "}
                    <span className="text-[#FF6314]">Kegiatan</span>
                  </h2>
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
                          <CalendarItemIcon icon={item.icon} />
                        </div>
                      </div>

                      {/* Bagian Bawah: Judul Kegiatan, Lokasi, Pill Tanggal */}
                      <div
                        className={`flex flex-1 flex-col justify-between px-4 py-3.5 ${bottomBg}`}
                      >
                        <div>
                          <h3 className="font-display text-sm font-extrabold leading-snug sm:text-[15px]">
                            {item.title}
                          </h3>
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
      </div>
    </div>
  );
}
