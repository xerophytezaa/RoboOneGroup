import type { RegistrationRow } from "./types";

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace("Rp", "Rp ");
}

export function exportRegistrationsToCsv(rows: RegistrationRow[]) {
  const headers = [
    "Kode Registrasi",
    "Nama Tim",
    "Asal Sekolah",
    "Jenjang",
    "Kategori",
    "Pembina",
    "WhatsApp",
    "Anggota",
    "Paket",
    "Biaya",
    "Status",
    "Tanggal Daftar",
  ];

  const escape = (val: string | number) =>
    `"${String(val ?? "").replace(/"/g, '""')}"`;

  const lines = [
    headers.join(","),
    ...rows.map((r) =>
      [
        r.registration_code,
        r.team_name,
        r.school_name,
        r.level_label,
        r.category_name,
        r.coach_name,
        r.whatsapp,
        (r.members || []).join(" | "),
        r.pricing_tier,
        r.amount,
        r.status,
        r.created_at,
      ]
        .map(escape)
        .join(",")
    ),
  ];

  const blob = new Blob([lines.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `pendaftar-roboone-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
