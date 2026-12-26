import Link from "next/link";
import { Mail, MapPin, Phone, Globe, Landmark } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { DEFAULT_SETTINGS } from "@/lib/seed-data";

export function Footer() {
  const s = DEFAULT_SETTINGS;

  return (
    <footer className="border-t-2 border-carbon bg-carbon text-slate-300">
      <div className="bg-blueprint-dark">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="lg:col-span-1">
              <BrandMark dark />
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Akademi robotik & penyelenggara kompetisi nasional yang
                mencetak generasi pembuat teknologi kreatif dari tingkat SD/MI,
                SMP/MTs, SMA/MA hingga Umum.
              </p>
              <a
                href={`https://wa.me/${s.whatsapp_number}?text=${encodeURIComponent(
                  "Halo Admin RoboOne Indonesia, saya ingin bertanya tentang program kerja sama dengan RoboOne."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-signal px-4 py-2 text-sm font-bold text-white transition hover:bg-signal-dark"
              >
                <Phone className="h-4 w-4" />
                Chat WA Admin
              </a>
            </div>

            {/* Navigasi */}
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Navigasi
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="transition hover:text-signal">
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link href="/lomba/" className="transition hover:text-signal">
                    Edukasi
                  </Link>
                </li>
                <li>
                  <Link href="/daftar/" className="transition hover:text-signal">
                    Kalender Kegiatan
                  </Link>
                </li>
                <li>
                  <Link href="/kalender/" className="transition hover:text-signal">
                    Galeri
                  </Link>
                </li>
                <li>
                  <Link href="/galeri/" className="transition hover:text-signal">
                    Tentang RoboOne
                  </Link>
                </li>
              </ul>
            </div>

            {/* Sekretariat & Kontak */}
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Kontak & Sekretariat
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                  <span>{s.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-signal" />
                  <a
                    href={`https://wa.me/${s.whatsapp_number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono hover:text-white"
                  >
                    {s.whatsapp_display}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-signal" />
                  <a
                    href={`mailto:${s.email}`}
                    className="hover:text-white break-all"
                  >
                    {s.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-signal" />
                  <span className="font-mono">{s.website_url}</span>
                </li>
              </ul>
            </div>

            {/* Pembayaran */}
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Pembayaran Lomba
              </h3>
              <div className="mt-4 rounded-xl border border-carbon-line bg-carbon-soft p-4">
                <div className="flex items-center gap-2 text-signal">
                  <Landmark className="h-4 w-4" />
                  <span className="font-mono text-xs font-semibold uppercase">
                    {s.bank_name}
                  </span>
                </div>
                <p className="mt-2 font-mono text-lg font-bold tracking-wider text-white">
                  {s.bank_account_number}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  a.n. {s.bank_account_holder}
                </p>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Konfirmasi bukti transfer langsung melalui formulir website atau
                WA Admin resmi.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-carbon-line pt-6 text-xs text-slate-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} RoboOne Indonesia Robotics Academy.
              All rights reserved.
            </p>
            {/* <p className="font-mono">
              Built with Next.js • Tailwind • Supabase
            </p> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
