"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  FileImage,
  MessageCircle,
  Send,
  Trash2,
  UploadCloud,
  Users,
} from "lucide-react";
import { BankCard } from "./BankCard";
import {
  getFeaturedCompetition,
  getSiteSettings,
  submitRegistration,
} from "@/lib/data-service";
import { DEFAULT_COMPETITION, DEFAULT_SETTINGS } from "@/lib/seed-data";
import {
  buildWhatsAppConfirmationUrl,
  formatRupiah,
  generateRegistrationCode,
  getActivePricing,
} from "@/lib/utils";
import type {
  Competition,
  LevelCode,
  RegistrationPayload,
  SiteSettings,
} from "@/lib/types";

const LEVEL_OPTIONS: { code: LevelCode; label: string }[] = [
  { code: "SD", label: "SD/MI (Kelas 4–6)" },
  { code: "SMP", label: "SMP/MTs" },
  { code: "SMA", label: "SMA/MA" },
  { code: "UMUM", label: "Umum" },
];

type GlobalTimestampInfo = {
  iso: string;
  wibLabel: string;
  utcLabel: string;
  fullLabel: string;
};

/**
 * Mengambil waktu global (UTC) dari header HTTP server agar tidak bergantung
 * pada jam perangkat pendaftar. Otomatis fallback ke jam perangkat jika gagal.
 */
async function getGlobalTimestamp(): Promise<Date> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);
    const res = await fetch(window.location.origin, {
      method: "HEAD",
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    const dateHeader = res.headers.get("date");
    if (dateHeader) {
      const parsed = new Date(dateHeader);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed;
      }
    }
  } catch {
    // Fallback ke new Date() jika request HEAD / header Date tidak tersedia
  }
  return new Date();
}

function formatGlobalDateTime(date: Date): GlobalTimestampInfo {
  const dateWib = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);

  const timeWib = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  })
    .format(date)
    .replace(/\./g, ":");

  const utc = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);

  const wibLabel = `${dateWib}, ${timeWib} WIB`;
  const utcLabel = `${utc} UTC`;

  return {
    iso: date.toISOString(),
    wibLabel,
    utcLabel,
    fullLabel: `${wibLabel} (${utcLabel})`,
  };
}

export function RegistrationForm() {
  const searchParams = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [competition, setCompetition] =
    useState<Competition>(DEFAULT_COMPETITION);

  const [teamName, setTeamName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [levelCode, setLevelCode] = useState<LevelCode>("SD");
  const [categoryName, setCategoryName] = useState("");
  const [coachName, setCoachName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [members, setMembers] = useState<[string, string, string, string]>([
    "",
    "",
    "",
    "",
  ]);
  const [notes, setNotes] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofPreview, setProofPreview] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    payload: RegistrationPayload;
    mode: "supabase" | "demo";
    registeredAt: GlobalTimestampInfo;
  } | null>(null);

  useEffect(() => {
    getSiteSettings().then(setSettings);
    getFeaturedCompetition().then((comp) => {
      setCompetition(comp);
      const qLevel = searchParams.get("level") as LevelCode | null;
      const qCat = searchParams.get("category");
      if (qLevel && ["SD", "SMP", "SMA", "UMUM"].includes(qLevel)) {
        setLevelCode(qLevel);
        const match = comp.categories.find(
          (c) => c.level_code === qLevel && (!qCat || c.name === qCat)
        );
        if (match) setCategoryName(match.name);
      } else if (comp.categories.length > 0) {
        const firstSd = comp.categories.find((c) => c.level_code === "SD");
        setCategoryName(firstSd?.name || comp.categories[0].name);
      }
    });
  }, [searchParams]);

  const availableCategories = useMemo(
    () => competition.categories.filter((c) => c.level_code === levelCode),
    [competition.categories, levelCode]
  );

  useEffect(() => {
    if (
      availableCategories.length > 0 &&
      !availableCategories.some((c) => c.name === categoryName)
    ) {
      setCategoryName(availableCategories[0].name);
    }
  }, [availableCategories, categoryName]);

  const pricing = useMemo(() => getActivePricing(competition), [competition]);
  const selectedLevelLabel =
    LEVEL_OPTIONS.find((l) => l.code === levelCode)?.label || levelCode;

  const handleFileChange = (file: File | null) => {
    if (!file) {
      setProofFile(null);
      setProofPreview(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg("Ukuran file bukti transfer maksimal 5 MB.");
      return;
    }
    setErrorMsg(null);
    setProofFile(file);
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => setProofPreview(String(reader.result));
      reader.readAsDataURL(file);
    } else {
      setProofPreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !teamName.trim() ||
      !schoolName.trim() ||
      !coachName.trim() ||
      !whatsapp.trim()
    ) {
      setErrorMsg(
        "Mohon lengkapi seluruh kolom wajib yang bertanda bintang (*)."
      );
      return;
    }

    if (!members[0].trim() || !members[1].trim() || !members[2].trim()) {
      setErrorMsg(
        "Sesuai ketentuan ROBOONE CUP, 1 tim wajib terdiri dari minimal 3 peserta (peserta ke-4 opsional)."
      );
      return;
    }

    const filledMembers = members.map((m) => m.trim()).filter(Boolean);

    setSubmitting(true);

    // Ambil tanggal & waktu global otomatis tepat saat tombol kirim diklik
    const globalDate = await getGlobalTimestamp();
    const registeredAt = formatGlobalDateTime(globalDate);
    const timestampNote = `Tanggal Daftar (Global): ${registeredAt.fullLabel}`;
    const finalNotes = notes.trim()
      ? `${notes.trim()}\n${timestampNote}`
      : timestampNote;

    const payload: RegistrationPayload = {
      registration_code: generateRegistrationCode(),
      competition_id:
        competition.slug === competition.id ? undefined : competition.id,
      competition_title: competition.title,
      team_name: teamName.trim(),
      school_name: schoolName.trim(),
      level_code: levelCode,
      level_label: selectedLevelLabel,
      category_name: categoryName,
      coach_name: coachName.trim(),
      whatsapp: whatsapp.trim(),
      email: email.trim() || undefined,
      members: filledMembers,
      pricing_tier: pricing.tier,
      amount: pricing.fee,
      status: "Menunggu Verifikasi",
      notes: finalNotes,
    };

    const result = await submitRegistration(payload, proofFile);
    setSubmitting(false);

    if (!result.success) {
      setErrorMsg(
        result.error || "Terjadi kesalahan saat menyimpan pendaftaran."
      );
      return;
    }

    setSubmittedData({ payload, mode: result.mode, registeredAt });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submittedData) {
    const waUrl = buildWhatsAppConfirmationUrl(settings, submittedData.payload);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-2xl rounded-3xl border-2 border-carbon bg-surface p-8 shadow-[8px_8px_0_0_#0F1419]"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-live/15 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
          Pendaftaran Berhasil Dikirim
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-carbon">
          Status: Menunggu Verifikasi
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Data tim <strong>{submittedData.payload.team_name}</strong> sudah
          tercatat. Langkah terakhir: klik tombol WhatsApp di bawah agar admin
          kami ({settings.whatsapp_display}) segera memverifikasi bukti transfer{" "}
          {settings.bank_name} Anda.
        </p>

        <div className="mt-6 rounded-2xl border-2 border-dashed border-carbon/30 bg-canvas p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <span className="font-mono text-xs text-slate-500">
              KODE REGISTRASI
            </span>
            <span className="font-mono text-xl font-bold text-signal">
              {submittedData.payload.registration_code}
            </span>
          </div>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-slate-500">
                Asal Sekolah / Instansi
              </dt>
              <dd className="font-bold text-carbon">
                {submittedData.payload.school_name}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Jenjang &amp; Kategori</dt>
              <dd className="font-bold text-carbon">
                {submittedData.payload.level_label} —{" "}
                {submittedData.payload.category_name}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">
                Anggota Tim ({submittedData.payload.members.length} Peserta)
              </dt>
              <dd className="font-medium text-carbon">
                {submittedData.payload.members.join(", ")}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Biaya Pendaftaran</dt>
              <dd className="font-mono font-bold text-carbon">
                {formatRupiah(submittedData.payload.amount)} (
                {submittedData.payload.pricing_tier})
              </dd>
            </div>
            <div className="border-t border-slate-200 pt-3 sm:col-span-2">
              <dt className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-signal" />
                Tanggal &amp; Waktu Pendaftaran (Otomatis Global)
              </dt>
              <dd className="mt-0.5 font-bold text-carbon">
                {submittedData.registeredAt.wibLabel}
              </dd>
              <dd className="font-mono text-[11px] text-slate-500">
                UTC: {submittedData.registeredAt.utcLabel}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-carbon bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-[4px_4px_0_0_#0F1419] transition hover:-translate-y-0.5 hover:bg-emerald-600"
          >
            <MessageCircle className="h-5 w-5" />
            Konfirmasi ke WhatsApp Admin
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setTeamName("");
              setMembers(["", "", "", ""]);
              setNotes("");
              setProofFile(null);
              setProofPreview(null);
            }}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border-2 border-carbon bg-canvas px-6 py-3.5 text-sm font-bold text-carbon transition hover:bg-white"
          >
            Daftarkan Tim Lain
          </button>
        </div>

        {submittedData.mode === "demo" && (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-800">
            Mode pratinjau lokal: Supabase belum terhubung di environment ini,
            data tersimpan sementara di browser Anda dan siap terhubung otomatis
            setelah `.env.local` diisi.
          </p>
        )}
      </motion.div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Main Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border-2 border-carbon bg-surface p-6 shadow-[6px_6px_0_0_#0F1419] sm:p-8 lg:col-span-8"
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Formulir Tim Peserta
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-carbon">
            Data Pendaftaran {competition.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Isi lengkap data tim (minimal 3 peserta, maksimal 4 peserta —
            peserta ke-4 opsional) lalu unggah bukti transfer pembayaran.
          </p>
        </div>

        {errorMsg && (
          <div className="flex items-start gap-3 rounded-xl border-2 border-red-500 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Info Tim & Sekolah */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-carbon">
              Nama Tim <span className="text-signal">*</span>
            </label>
            <input
              type="text"
              required
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Contoh: Garuda Bot Ciracas"
              className="w-full rounded-xl border-2 border-slate-300 bg-canvas px-4 py-3 text-sm font-medium text-carbon outline-none transition focus:border-carbon focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-carbon">
              Asal Sekolah / Instansi <span className="text-signal">*</span>
            </label>
            <input
              type="text"
              required
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              placeholder="Contoh: SMPN 103 Jakarta Timur"
              className="w-full rounded-xl border-2 border-slate-300 bg-canvas px-4 py-3 text-sm font-medium text-carbon outline-none transition focus:border-carbon focus:bg-white"
            />
          </div>
        </div>

        {/* Jenjang & Kategori */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-carbon">
              Jenjang Lomba <span className="text-signal">*</span>
            </label>
            <select
              value={levelCode}
              onChange={(e) => setLevelCode(e.target.value as LevelCode)}
              className="w-full rounded-xl border-2 border-slate-300 bg-canvas px-4 py-3 text-sm font-medium text-carbon outline-none transition focus:border-carbon focus:bg-white"
            >
              {LEVEL_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-carbon">
              Kategori Lomba <span className="text-signal">*</span>
            </label>
            <select
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="w-full rounded-xl border-2 border-slate-300 bg-canvas px-4 py-3 text-sm font-medium text-carbon outline-none transition focus:border-carbon focus:bg-white"
            >
              {availableCategories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                  {cat.level_code === "UMUM" ? " (Robot Panitia)" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Anggota Tim (3 wajib, 1 opsional) */}
        <div className="rounded-2xl border border-slate-200 bg-canvas p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-signal" />
              <span className="text-xs font-bold uppercase tracking-wider text-carbon">
                Daftar Peserta / Anggota Tim (Min. 3, Maks. 4){" "}
                <span className="text-signal">*</span>
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-500">
              Peserta 4 opsional
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1, 2, 3].map((idx) => {
              const isOptional = idx === 3;
              return (
                <div key={idx}>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    Peserta {idx + 1}{" "}
                    {isOptional ? (
                      <span className="font-normal normal-case text-slate-400">
                        (Opsional)
                      </span>
                    ) : (
                      <span className="text-signal">*</span>
                    )}
                  </label>
                  <input
                    type="text"
                    required={!isOptional}
                    value={members[idx]}
                    onChange={(e) => {
                      const next = [...members] as [
                        string,
                        string,
                        string,
                        string,
                      ];
                      next[idx] = e.target.value;
                      setMembers(next);
                    }}
                    placeholder={
                      isOptional
                        ? "Nama Peserta 4 (opsional)"
                        : `Nama Peserta ${idx + 1}`
                    }
                    className="w-full rounded-xl border-2 border-slate-300 bg-surface px-3.5 py-2.5 text-sm font-medium text-carbon outline-none transition focus:border-carbon"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Pembina & Kontak */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-carbon">
              Nama Pembina / PJ <span className="text-signal">*</span>
            </label>
            <input
              type="text"
              required
              value={coachName}
              onChange={(e) => setCoachName(e.target.value)}
              placeholder="Bpk/Ibu Guru atau Ketua"
              className="w-full rounded-xl border-2 border-slate-300 bg-canvas px-4 py-3 text-sm font-medium text-carbon outline-none transition focus:border-carbon focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-carbon">
              No. WhatsApp Aktif <span className="text-signal">*</span>
            </label>
            <input
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="08xxxxxxxxxx"
              className="w-full rounded-xl border-2 border-slate-300 bg-canvas px-4 py-3 font-mono text-sm font-medium text-carbon outline-none transition focus:border-carbon focus:bg-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-carbon">
              Email (Opsional)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tim@sekolah.sch.id"
              className="w-full rounded-xl border-2 border-slate-300 bg-canvas px-4 py-3 text-sm font-medium text-carbon outline-none transition focus:border-carbon focus:bg-white"
            />
          </div>
        </div>

        {/* Upload Bukti Transfer */}
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-carbon">
            Upload Bukti Transfer ({settings.bank_name})
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.pdf"
            onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
            className="hidden"
          />

          {!proofFile ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFileChange(e.dataTransfer.files?.[0] || null);
              }}
              className="flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-400 bg-canvas px-6 py-8 text-center transition hover:border-signal hover:bg-orange-50/40"
            >
              <UploadCloud className="h-9 w-9 text-signal" />
              <p className="mt-2 text-sm font-bold text-carbon">
                Klik atau seret file bukti transfer ke sini
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                JPG, PNG, atau PDF • Maks. 5 MB (boleh menyusul via WA)
              </p>
            </button>
          ) : (
            <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-carbon bg-canvas p-4">
              <div className="flex min-w-0 items-center gap-3">
                {proofPreview ? (
                  <img
                    src={proofPreview}
                    alt="Preview bukti transfer"
                    className="h-14 w-14 rounded-lg border border-slate-300 object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-slate-300 bg-white text-signal">
                    <FileImage className="h-6 w-6" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-carbon">
                    {proofFile.name}
                  </p>
                  <p className="font-mono text-xs text-slate-500">
                    {(proofFile.size / 1024).toFixed(0)} KB • Siap diunggah
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleFileChange(null)}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-100"
                aria-label="Hapus file"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Catatan */}
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-carbon">
            Catatan Tambahan (Opsional)
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Misal: kebutuhan surat undangan sekolah atau catatan khusus lainnya."
            className="w-full rounded-xl border-2 border-slate-300 bg-canvas px-4 py-3 text-sm font-medium text-carbon outline-none transition focus:border-carbon focus:bg-white"
          />
        </div>

        <div className="space-y-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-carbon bg-signal px-6 py-4 text-base font-bold text-white shadow-[5px_5px_0_0_#0F1419] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#0F1419] disabled:opacity-60"
          >
            <Send className="h-5 w-5" />
            {submitting
              ? "Mengirim Data Tim..."
              : "Kirim Pendaftaran & Konfirmasi WA"}
          </button>
          <p className="text-center font-mono text-[11px] text-slate-500">
            {/* Tanggal &amp; waktu pendaftaran (waktu global WIB/UTC) tercatat
            otomatis saat tombol kirim ditekan. */}
          </p>
        </div>
      </form>

      {/* Sidebar Summary */}
      <aside className="space-y-5 lg:col-span-4">
        <div className="rounded-2xl border-2 border-carbon bg-carbon p-6 text-white shadow-[5px_5px_0_0_#FF4D1C]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
              Tarif Aktif Saat Ini
            </span>
            <span className="rounded-full bg-live/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-live">
              {pricing.tier.toUpperCase()}
            </span>
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-white">
            {formatRupiah(pricing.fee)}
            <span className="ml-1 font-sans text-sm font-normal text-slate-400">
              / tim
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-400">{pricing.label}</p>
          <div className="mt-4 space-y-2 border-t border-carbon-line pt-4 text-xs text-slate-300">
            <div className="flex justify-between">
              <span>Event</span>
              <span className="font-semibold text-white">
                {competition.title}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Tanggal</span>
              <span className="font-semibold text-white">
                {competition.event_date_label}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Lokasi</span>
              <span className="font-semibold text-white">Mall Cijantung</span>
            </div>
            <div className="flex justify-between">
              <span>Ukuran Tim</span>
              <span className="font-semibold text-white">
                3–4 Peserta / Tim
              </span>
            </div>
          </div>
        </div>

        <BankCard settings={settings} compact />

        <div className="rounded-2xl border-2 border-slate-200 bg-surface p-5 text-sm">
          <p className="font-display font-bold text-carbon">
            Alur Setelah Klik Kirim
          </p>
          <ol className="mt-3 space-y-2.5 text-xs text-slate-600">
            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-carbon font-mono text-[10px] font-bold text-white">
                1
              </span>
              Data, tanggal pendaftaran otomatis (waktu global), &amp; bukti
              transfer tersimpan dengan status <em>Menunggu Verifikasi</em>.
            </li>
            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-carbon font-mono text-[10px] font-bold text-white">
                2
              </span>
              Anda mendapat kode registrasi unik <code>RB1-2027-XXXX</code>.
            </li>
            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal font-mono text-[10px] font-bold text-white">
                3
              </span>
              Tombol WhatsApp langsung membuka chat ke Admin (
              {settings.whatsapp_display}) dengan pesan otomatis.
            </li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
