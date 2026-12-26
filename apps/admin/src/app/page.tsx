"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Plus,
  Save,
  Search,
  Settings,
  Trash2,
  Trophy,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { LoginView } from "@/components/LoginView";
import {
  DEMO_CALENDAR,
  DEMO_COMPETITION,
  DEMO_GALLERY,
  DEMO_REGISTRATIONS,
  DEMO_SETTINGS,
} from "@/lib/seed-data";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { exportRegistrationsToCsv, formatRupiah } from "@/lib/utils";
import type {
  CalendarEvent,
  Competition,
  GalleryItem,
  RegistrationRow,
  RegistrationStatus,
  SiteSettings,
} from "@/lib/types";

type TabId =
  | "overview"
  | "registrations"
  | "competition"
  | "calendar"
  | "gallery"
  | "settings";

const STATUS_BADGE: Record<RegistrationStatus, string> = {
  "Menunggu Verifikasi": "bg-amber-100 text-amber-800 border-amber-300",
  Terverifikasi: "bg-emerald-100 text-emerald-800 border-emerald-300",
  Ditolak: "bg-red-100 text-red-800 border-red-300",
};

export default function AdminDashboardPage() {
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [tab, setTab] = useState<TabId>("overview");
  const [toast, setToast] = useState<string | null>(null);

  const [settings, setSettings] = useState<SiteSettings>(DEMO_SETTINGS);
  const [competition, setCompetition] = useState<Competition>(DEMO_COMPETITION);
  const [registrations, setRegistrations] =
    useState<RegistrationRow[]>(DEMO_REGISTRATIONS);
  const [calendar, setCalendar] = useState<CalendarEvent[]>(DEMO_CALENDAR);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEMO_GALLERY);

  const [regSearch, setRegSearch] = useState("");
  const [regStatusFilter, setRegStatusFilter] = useState<
    "Semua" | RegistrationStatus
  >("Semua");
  const [proofModal, setProofModal] = useState<RegistrationRow | null>(null);

  // Add Calendar form
  const [newEvt, setNewEvt] = useState({
    title: "",
    event_type: "Workshop" as CalendarEvent["event_type"],
    start_date: "2027-02-15",
    time_label: "09:00 – 12:00 WIB",
    location: "Sekretariat RoboOne, Ciracas",
    description: "",
    status: "Terjadwal" as CalendarEvent["status"],
  });

  // Add Gallery form
  const [newGal, setNewGal] = useState({
    title: "",
    category: "Kompetisi" as GalleryItem["category"],
    image_url: "",
    event_date: new Date().toISOString().slice(0, 10),
    location: "Jakarta Timur",
    caption: "",
  });

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.email) setAdminEmail(data.user.email);
    });
  }, []);

  useEffect(() => {
    const client = supabase;
    if (!adminEmail || !isSupabaseConfigured || !client) return;
    const loadAll = async () => {
      const [sRes, cRes, rRes, calRes, gRes] = await Promise.all([
        client.from("site_settings").select("*").eq("id", 1).single(),
        client.from("competitions").select("*").limit(1).single(),
        client
          .from("registrations")
          .select("*")
          .order("created_at", { ascending: false }),
        client
          .from("events_calendar")
          .select("*")
          .order("start_date", { ascending: true }),
        client
          .from("gallery_items")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);
      if (sRes.data) setSettings(sRes.data as SiteSettings);
      if (cRes.data) setCompetition(cRes.data as Competition);
      if (rRes.data) setRegistrations(rRes.data as RegistrationRow[]);
      if (calRes.data) setCalendar(calRes.data as CalendarEvent[]);
      if (gRes.data) setGallery(gRes.data as GalleryItem[]);
    };
    loadAll();
  }, [adminEmail]);

  const filteredRegs = useMemo(() => {
    return registrations.filter((r) => {
      const matchStatus =
        regStatusFilter === "Semua" || r.status === regStatusFilter;
      const q = regSearch.toLowerCase();
      const matchQuery =
        !q ||
        r.team_name.toLowerCase().includes(q) ||
        r.school_name.toLowerCase().includes(q) ||
        r.registration_code.toLowerCase().includes(q) ||
        r.category_name.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [registrations, regSearch, regStatusFilter]);

  const stats = useMemo(() => {
    const pending = registrations.filter(
      (r) => r.status === "Menunggu Verifikasi"
    ).length;
    const verified = registrations.filter(
      (r) => r.status === "Terverifikasi"
    ).length;
    const revenue = registrations
      .filter((r) => r.status === "Terverifikasi")
      .reduce((acc, r) => acc + (r.amount || 0), 0);
    return { total: registrations.length, pending, verified, revenue };
  }, [registrations]);

  const updateRegStatus = async (id: string, status: RegistrationStatus) => {
    setRegistrations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    if (proofModal?.id === id) setProofModal({ ...proofModal, status });
    if (supabase) {
      await supabase.from("registrations").update({ status }).eq("id", id);
    }
    notify(`Status tim diperbarui menjadi "${status}".`);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (supabase) {
      await supabase
        .from("site_settings")
        .upsert({ id: 1, ...settings, updated_at: new Date().toISOString() });
    }
    notify("Pengaturan profil & rekening berhasil disimpan.");
  };

  const handleSaveCompetition = async (e: React.FormEvent) => {
    e.preventDefault();
    if (supabase && competition.id !== competition.slug) {
      await supabase
        .from("competitions")
        .update({
          title: competition.title,
          event_date_label: competition.event_date_label,
          location: competition.location,
          early_bird_fee: Number(competition.early_bird_fee),
          normal_fee: Number(competition.normal_fee),
          early_bird_label: competition.early_bird_label,
          normal_label: competition.normal_label,
          updated_at: new Date().toISOString(),
        })
        .eq("id", competition.id);
    }
    notify("Pengaturan lomba ROBOONE CUP berhasil disimpan.");
  };

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvt.title.trim()) return;
    if (supabase) {
      const { data } = await supabase
        .from("events_calendar")
        .insert(newEvt)
        .select()
        .single();
      if (data) setCalendar((prev) => [...prev, data as CalendarEvent]);
    } else {
      setCalendar((prev) => [
        ...prev,
        { id: `evt-${Date.now()}`, ...newEvt },
      ]);
    }
    setNewEvt({ ...newEvt, title: "", description: "" });
    notify("Agenda kegiatan ditambahkan ke kalender.");
  };

  const handleDeleteEvent = async (id: string) => {
    setCalendar((prev) => prev.filter((e) => e.id !== id));
    if (supabase) await supabase.from("events_calendar").delete().eq("id", id);
    notify("Agenda berhasil dihapus.");
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGal.title.trim() || !newGal.image_url.trim()) return;
    if (supabase) {
      const { data } = await supabase
        .from("gallery_items")
        .insert(newGal)
        .select()
        .single();
      if (data) setGallery((prev) => [data as GalleryItem, ...prev]);
    } else {
      setGallery((prev) => [
        { id: `gal-${Date.now()}`, ...newGal },
        ...prev,
      ]);
    }
    setNewGal({ ...newGal, title: "", image_url: "", caption: "" });
    notify("Foto baru ditambahkan ke galeri.");
  };

  const handleDeleteGallery = async (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
    if (supabase) await supabase.from("gallery_items").delete().eq("id", id);
    notify("Foto dihapus dari galeri.");
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setAdminEmail(null);
  };

  if (!adminEmail) {
    return <LoginView onAuthenticated={setAdminEmail} />;
  }

  const NAV_ITEMS: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Ringkasan", icon: LayoutDashboard },
    { id: "registrations", label: "Data Pendaftar", icon: Users },
    { id: "competition", label: "Manajemen Lomba", icon: Trophy },
    { id: "calendar", label: "Kalender", icon: CalendarDays },
    { id: "gallery", label: "Galeri Foto", icon: ImageIcon },
    { id: "settings", label: "Profil & Rekening", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="flex w-full flex-col justify-between bg-carbon text-white lg:w-64 lg:shrink-0">
        <div className="p-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <p className="font-display text-lg font-bold">
                ROBO<span className="text-signal">ONE</span> CMS
              </p>
              <p className="font-mono text-[10px] text-slate-400">
                admin.roboonegroup.com
              </p>
            </div>
            <span className="rounded bg-signal/20 px-2 py-0.5 font-mono text-[10px] font-bold text-signal">
              {isSupabaseConfigured ? "LIVE" : "DEMO"}
            </span>
          </div>

          <nav className="mt-5 flex flex-wrap gap-1.5 lg:flex-col">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${active
                      ? "bg-signal text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden border-t border-slate-800 p-5 lg:block">
          <p className="truncate font-mono text-[11px] text-slate-400">
            {adminEmail}
          </p>
          <a
            href="https://roboonegroup.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-signal hover:underline"
          >
            Buka Website Publik
            <ExternalLink className="h-3 w-3" />
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10">
        {toast && (
          <div className="fixed right-5 bottom-5 z-50 rounded-xl border-2 border-carbon bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-lg">
            {toast}
          </div>
        )}

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-bold text-carbon">
                  Ringkasan Dashboard
                </h1>
                <p className="text-sm text-slate-600">
                  Pantau pendaftar {competition.title} dan kelola konten web
                  utama secara real-time.
                </p>
              </div>
              <button
                type="button"
                onClick={() => exportRegistrationsToCsv(registrations)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-carbon bg-surface px-4 py-2.5 text-xs font-bold text-carbon transition hover:bg-carbon hover:text-white"
              >
                <Download className="h-4 w-4" />
                Backup CSV Pendaftar
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border-2 border-carbon bg-surface p-5">
                <p className="font-mono text-xs uppercase text-slate-500">
                  Total Tim
                </p>
                <p className="mt-2 font-mono text-3xl font-bold text-carbon">
                  {stats.total}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-5">
                <p className="font-mono text-xs uppercase text-amber-800">
                  Menunggu Verifikasi
                </p>
                <p className="mt-2 font-mono text-3xl font-bold text-amber-900">
                  {stats.pending}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50 p-5">
                <p className="font-mono text-xs uppercase text-emerald-800">
                  Terverifikasi
                </p>
                <p className="mt-2 font-mono text-3xl font-bold text-emerald-900">
                  {stats.verified}
                </p>
              </div>
              <div className="rounded-2xl border-2 border-carbon bg-carbon p-5 text-white">
                <p className="font-mono text-xs uppercase text-slate-400">
                  Dana Terverifikasi
                </p>
                <p className="mt-2 font-mono text-2xl font-bold text-signal">
                  {formatRupiah(stats.revenue)}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-carbon bg-surface p-6">
              <h2 className="font-display text-lg font-bold text-carbon">
                Pendaftar Terbaru
              </h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b-2 border-slate-200 font-mono text-[11px] uppercase text-slate-500">
                    <tr>
                      <th className="py-2.5 pr-4">Kode</th>
                      <th className="py-2.5 pr-4">Tim</th>
                      <th className="py-2.5 pr-4">Kategori</th>
                      <th className="py-2.5 pr-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {registrations.slice(0, 5).map((r) => (
                      <tr key={r.id}>
                        <td className="py-3 pr-4 font-mono text-xs font-bold text-signal">
                          {r.registration_code}
                        </td>
                        <td className="py-3 pr-4 font-semibold text-carbon">
                          {r.team_name}
                          <div className="text-xs font-normal text-slate-500">
                            {r.school_name}
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-xs">
                          {r.level_code} — {r.category_name}
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${STATUS_BADGE[r.status]}`}
                          >
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* REGISTRATIONS */}
        {tab === "registrations" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="font-display text-3xl font-bold text-carbon">
                Data Pendaftar Lomba
              </h1>
              <button
                type="button"
                onClick={() => exportRegistrationsToCsv(filteredRegs)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-carbon px-4 py-2.5 text-xs font-bold text-white transition hover:bg-signal"
              >
                <Download className="h-4 w-4" />
                Export CSV ({filteredRegs.length})
              </button>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={regSearch}
                  onChange={(e) => setRegSearch(e.target.value)}
                  placeholder="Cari kode, nama tim, sekolah, atau kategori..."
                  className="w-full rounded-xl border-2 border-slate-300 bg-surface py-2.5 pr-4 pl-10 text-sm outline-none focus:border-carbon"
                />
              </div>
              <select
                value={regStatusFilter}
                onChange={(e) =>
                  setRegStatusFilter(
                    e.target.value as "Semua" | RegistrationStatus
                  )
                }
                className="rounded-xl border-2 border-slate-300 bg-surface px-4 py-2.5 text-sm font-semibold outline-none focus:border-carbon"
              >
                <option value="Semua">Semua Status</option>
                <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
                <option value="Terverifikasi">Terverifikasi</option>
                <option value="Ditolak">Ditolak</option>
              </select>
            </div>

            <div className="overflow-x-auto rounded-2xl border-2 border-carbon bg-surface">
              <table className="w-full text-left text-sm">
                <thead className="border-b-2 border-carbon bg-canvas font-mono text-[11px] uppercase text-slate-600">
                  <tr>
                    <th className="p-4">Kode</th>
                    <th className="p-4">Tim & Sekolah</th>
                    <th className="p-4">Jenjang / Kategori</th>
                    <th className="p-4">Biaya</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredRegs.map((r) => (
                    <tr key={r.id} className="hover:bg-canvas/60">
                      <td className="p-4 font-mono text-xs font-bold text-signal">
                        {r.registration_code}
                      </td>
                      <td className="p-4">
                        <p className="font-bold text-carbon">{r.team_name}</p>
                        <p className="text-xs text-slate-500">{r.school_name}</p>
                      </td>
                      <td className="p-4 text-xs">
                        <span className="font-bold text-carbon">
                          {r.level_label}
                        </span>
                        <div className="text-slate-600">{r.category_name}</div>
                      </td>
                      <td className="p-4 font-mono text-xs font-bold">
                        {formatRupiah(r.amount)}
                        <div className="text-[10px] font-normal text-slate-500">
                          {r.pricing_tier}
                        </div>
                      </td>
                      <td className="p-4">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${STATUS_BADGE[r.status]}`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setProofModal(r)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold hover:border-carbon"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Detail
                          </button>
                          {r.status !== "Terverifikasi" && (
                            <button
                              type="button"
                              onClick={() =>
                                updateRegStatus(r.id, "Terverifikasi")
                              }
                              className="inline-flex cursor-pointer items-center rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-700"
                              title="Verifikasi"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* COMPETITION */}
        {tab === "competition" && (
          <form
            onSubmit={handleSaveCompetition}
            className="max-w-3xl space-y-6 rounded-2xl border-2 border-carbon bg-surface p-7"
          >
            <h1 className="font-display text-2xl font-bold text-carbon">
              Manajemen Event & Harga Lomba
            </h1>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                  Nama Event
                </label>
                <input
                  value={competition.title}
                  onChange={(e) =>
                    setCompetition({ ...competition, title: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm font-medium outline-none focus:border-carbon"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                  Label Tanggal
                </label>
                <input
                  value={competition.event_date_label}
                  onChange={(e) =>
                    setCompetition({
                      ...competition,
                      event_date_label: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm font-medium outline-none focus:border-carbon"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                  Lokasi Venue
                </label>
                <input
                  value={competition.location}
                  onChange={(e) =>
                    setCompetition({ ...competition, location: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm font-medium outline-none focus:border-carbon"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                  Tarif Early Bird (Rp)
                </label>
                <input
                  type="number"
                  value={competition.early_bird_fee}
                  onChange={(e) =>
                    setCompetition({
                      ...competition,
                      early_bird_fee: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border-2 border-slate-300 px-3.5 py-2.5 font-mono text-sm outline-none focus:border-carbon"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                  Tarif Normal (Rp)
                </label>
                <input
                  type="number"
                  value={competition.normal_fee}
                  onChange={(e) =>
                    setCompetition({
                      ...competition,
                      normal_fee: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border-2 border-slate-300 px-3.5 py-2.5 font-mono text-sm outline-none focus:border-carbon"
                />
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-signal px-6 py-3 text-sm font-bold text-white hover:bg-orange-600"
            >
              <Save className="h-4 w-4" />
              Simpan Perubahan Lomba
            </button>
          </form>
        )}

        {/* CALENDAR */}
        {tab === "calendar" && (
          <div className="space-y-6">
            <h1 className="font-display text-3xl font-bold text-carbon">
              Kelola Kalender Kegiatan
            </h1>

            <form
              onSubmit={handleAddEvent}
              className="grid gap-3 rounded-2xl border-2 border-carbon bg-surface p-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <input
                required
                placeholder="Judul agenda baru..."
                value={newEvt.title}
                onChange={(e) => setNewEvt({ ...newEvt, title: e.target.value })}
                className="rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-carbon sm:col-span-2"
              />
              <select
                value={newEvt.event_type}
                onChange={(e) =>
                  setNewEvt({
                    ...newEvt,
                    event_type: e.target.value as CalendarEvent["event_type"],
                  })
                }
                className="rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-carbon"
              >
                <option value="Kompetisi">Kompetisi</option>
                <option value="Workshop">Workshop</option>
                <option value="Ekskul">Ekskul</option>
                <option value="Pendaftaran">Pendaftaran</option>
              </select>
              <input
                type="date"
                value={newEvt.start_date}
                onChange={(e) =>
                  setNewEvt({ ...newEvt, start_date: e.target.value })
                }
                className="rounded-xl border-2 border-slate-300 px-3.5 py-2.5 font-mono text-sm outline-none focus:border-carbon"
              />
              <input
                placeholder="Lokasi"
                value={newEvt.location}
                onChange={(e) =>
                  setNewEvt({ ...newEvt, location: e.target.value })
                }
                className="rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-carbon"
              />
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-signal px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600"
              >
                <Plus className="h-4 w-4" />
                Tambah Agenda
              </button>
            </form>

            <div className="space-y-3">
              {calendar.map((evt) => (
                <div
                  key={evt.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border-2 border-carbon bg-surface p-5"
                >
                  <div>
                    <span className="rounded bg-carbon px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                      {evt.event_type}
                    </span>
                    <span className="ml-2 font-mono text-xs text-slate-500">
                      {evt.start_date} • {evt.location}
                    </span>
                    <h3 className="mt-1 font-display font-bold text-carbon">
                      {evt.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteEvent(evt.id)}
                    className="cursor-pointer rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100"
                    title="Hapus"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY */}
        {tab === "gallery" && (
          <div className="space-y-6">
            <h1 className="font-display text-3xl font-bold text-carbon">
              Kelola Galeri Kegiatan
            </h1>

            <form
              onSubmit={handleAddGallery}
              className="grid gap-3 rounded-2xl border-2 border-carbon bg-surface p-6 sm:grid-cols-2"
            >
              <input
                required
                placeholder="Judul dokumentasi..."
                value={newGal.title}
                onChange={(e) => setNewGal({ ...newGal, title: e.target.value })}
                className="rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-carbon"
              />
              <select
                value={newGal.category}
                onChange={(e) =>
                  setNewGal({
                    ...newGal,
                    category: e.target.value as GalleryItem["category"],
                  })
                }
                className="rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-carbon"
              >
                <option value="Kompetisi">Kompetisi</option>
                <option value="Ekskul">Ekskul</option>
                <option value="Workshop">Workshop</option>
                <option value="Karya Siswa">Karya Siswa</option>
              </select>
              <input
                required
                placeholder="URL Foto (Supabase Storage / link gambar)"
                value={newGal.image_url}
                onChange={(e) =>
                  setNewGal({ ...newGal, image_url: e.target.value })
                }
                className="rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-carbon sm:col-span-2"
              />
              <input
                placeholder="Caption singkat..."
                value={newGal.caption}
                onChange={(e) =>
                  setNewGal({ ...newGal, caption: e.target.value })
                }
                className="rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-carbon"
              />
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-signal px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600"
              >
                <Plus className="h-4 w-4" />
                Tambah Foto Galeri
              </button>
            </form>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((g) => (
                <div
                  key={g.id}
                  className="overflow-hidden rounded-2xl border-2 border-carbon bg-surface"
                >
                  <img
                    src={g.image_url}
                    alt={g.title}
                    className="aspect-[4/3] w-full object-cover bg-carbon"
                  />
                  <div className="flex items-start justify-between gap-3 p-4">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-signal">
                        {g.category}
                      </span>
                      <h3 className="font-display font-bold text-carbon">
                        {g.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(g.id)}
                      className="cursor-pointer rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {tab === "settings" && (
          <form
            onSubmit={handleSaveSettings}
            className="max-w-3xl space-y-6 rounded-2xl border-2 border-carbon bg-surface p-7"
          >
            <div>
              <h1 className="font-display text-2xl font-bold text-carbon">
                Profil, Kontak & Rekening Pembayaran
              </h1>
              <p className="text-sm text-slate-600">
                Perubahan di sini otomatis tercermin di website publik tanpa
                perlu mengubah kode.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                  No. WhatsApp (Tampilan)
                </label>
                <input
                  value={settings.whatsapp_display}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whatsapp_display: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border-2 border-slate-300 px-3.5 py-2.5 font-mono text-sm outline-none focus:border-carbon"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                  Email Resmi
                </label>
                <input
                  value={settings.email}
                  onChange={(e) =>
                    setSettings({ ...settings, email: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-carbon"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                  Alamat Sekretariat
                </label>
                <input
                  value={settings.address}
                  onChange={(e) =>
                    setSettings({ ...settings, address: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-carbon"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                  Nama Bank
                </label>
                <input
                  value={settings.bank_name}
                  onChange={(e) =>
                    setSettings({ ...settings, bank_name: e.target.value })
                  }
                  className="w-full rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-carbon"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                  Nomor Rekening
                </label>
                <input
                  value={settings.bank_account_number}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      bank_account_number: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border-2 border-slate-300 px-3.5 py-2.5 font-mono text-sm font-bold outline-none focus:border-carbon"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold uppercase text-slate-600">
                  Atas Nama Rekening
                </label>
                <input
                  value={settings.bank_account_holder}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      bank_account_holder: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border-2 border-slate-300 px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-carbon"
                />
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-signal px-6 py-3 text-sm font-bold text-white hover:bg-orange-600"
            >
              <Save className="h-4 w-4" />
              Simpan Pengaturan
            </button>
          </form>
        )}

        {/* MODAL DETAIL PENDAFTAR & BUKTI TRANSFER */}
        {proofModal && (
          <div
            onClick={() => setProofModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/80 p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border-2 border-carbon bg-surface p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-signal">
                    {proofModal.registration_code}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-carbon">
                    {proofModal.team_name}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {proofModal.school_name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setProofModal(null)}
                  className="cursor-pointer rounded-full p-1.5 hover:bg-canvas"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-canvas p-4 text-xs">
                <div>
                  <dt className="text-slate-500">Jenjang & Kategori</dt>
                  <dd className="font-bold text-carbon">
                    {proofModal.level_label} — {proofModal.category_name}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Biaya</dt>
                  <dd className="font-mono font-bold text-carbon">
                    {formatRupiah(proofModal.amount)} ({proofModal.pricing_tier})
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Pembina</dt>
                  <dd className="font-bold text-carbon">
                    {proofModal.coach_name}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">WhatsApp</dt>
                  <dd className="font-mono font-bold text-carbon">
                    {proofModal.whatsapp}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-slate-500">Anggota Tim (3 Peserta)</dt>
                  <dd className="font-semibold text-carbon">
                    {proofModal.members.join(", ")}
                  </dd>
                </div>
              </dl>

              <div className="mt-4">
                <p className="text-xs font-bold uppercase text-slate-500">
                  Bukti Transfer
                </p>
                {proofModal.payment_proof_url ? (
                  <img
                    src={proofModal.payment_proof_url}
                    alt="Bukti transfer"
                    className="mt-2 max-h-56 w-full rounded-xl border border-slate-300 object-contain bg-canvas"
                  />
                ) : (
                  <div className="mt-2 rounded-xl border border-dashed border-slate-300 bg-canvas p-5 text-center text-xs text-slate-500">
                    Belum ada file bukti transfer yang diunggah (cek konfirmasi
                    via WhatsApp Admin).
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => updateRegStatus(proofModal.id, "Terverifikasi")}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Verifikasi
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateRegStatus(proofModal.id, "Menunggu Verifikasi")
                  }
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-amber-600"
                >
                  <Clock className="h-4 w-4" />
                  Pending
                </button>
                <button
                  type="button"
                  onClick={() => updateRegStatus(proofModal.id, "Ditolak")}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700"
                >
                  <XCircle className="h-4 w-4" />
                  Tolak
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
