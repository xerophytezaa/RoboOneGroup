import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Competition, RegistrationPayload, SiteSettings } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace("Rp", "Rp ");
}

export function formatDateIndo(dateStr: string): string {
  if (!dateStr) return "-";
  const date = new Date(dateStr + "T00:00:00");
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatShortDateIndo(dateStr: string): {
  day: string;
  month: string;
  year: string;
} {
  const date = new Date(dateStr + "T00:00:00");
  return {
    day: new Intl.DateTimeFormat("id-ID", { day: "2-digit" }).format(date),
    month: new Intl.DateTimeFormat("id-ID", { month: "short" })
      .format(date)
      .toUpperCase(),
    year: String(date.getFullYear()),
  };
}

export function getActivePricing(competition: Competition): {
  tier: "Early Bird" | "Normal";
  fee: number;
  label: string;
  isEarlyBird: boolean;
} {
  const now = new Date();
  const deadline = new Date(competition.early_bird_deadline + "T23:59:59+07:00");
  const isEarlyBird = now <= deadline;
  return isEarlyBird
    ? {
        tier: "Early Bird",
        fee: competition.early_bird_fee,
        label: competition.early_bird_label,
        isEarlyBird: true,
      }
    : {
        tier: "Normal",
        fee: competition.normal_fee,
        label: competition.normal_label,
        isEarlyBird: false,
      };
}

export function generateRegistrationCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `RB1-2027-${suffix}`;
}

export function buildWhatsAppConfirmationUrl(
  settings: SiteSettings,
  reg: RegistrationPayload
): string {
  const memberList = reg.members
    .filter(Boolean)
    .map((m, i) => `   ${i + 1}. ${m}`)
    .join("\n");

  const text = [
    `Halo Admin RoboOne Indonesia,`,
    `Saya ingin melakukan *konfirmasi pendaftaran ${reg.competition_title}*.`,
    ``,
    `*Kode Registrasi:* ${reg.registration_code}`,
    `*Nama Tim:* ${reg.team_name}`,
    `*Asal Sekolah / Instansi:* ${reg.school_name}`,
    `*Jenjang:* ${reg.level_label}`,
    `*Kategori Lomba:* ${reg.category_name}`,
    `*Nama Pembina / Ketua:* ${reg.coach_name}`,
    `*Anggota Tim:*`,
    memberList || `   (1 tim terdiri dari 3 peserta)`,
    `*Paket Biaya:* ${reg.pricing_tier} (${formatRupiah(reg.amount)})`,
    `*Status Transfer:* Sudah transfer ke ${settings.bank_name} ${settings.bank_account_number} a.n. ${settings.bank_account_holder}`,
    ``,
    `Mohon bantuannya untuk verifikasi data tim kami. Terima kasih!`,
  ].join("\n");

  return `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(text)}`;
}
