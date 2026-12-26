export type LevelCode = "SD" | "SMP" | "SMA" | "UMUM";

export interface SiteSettings {
  brand_name: string;
  brand_tagline: string;
  website_url: string;
  whatsapp_display: string;
  whatsapp_number: string;
  email: string;
  address: string;
  bank_name: string;
  bank_account_number: string;
  bank_account_holder: string;
}

export interface CompetitionCategory {
  id: string;
  competition_id?: string;
  level_code: LevelCode;
  level_label: string;
  name: string;
  note?: string | null;
  sort_order: number;
}

export interface Competition {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  event_date_label: string;
  start_date: string;
  end_date: string;
  location: string;
  team_size: number;
  early_bird_fee: number;
  early_bird_label: string;
  early_bird_deadline: string;
  normal_fee: number;
  normal_label: string;
  is_active: boolean;
  is_featured: boolean;
  categories: CompetitionCategory[];
}

export type CalendarEventType =
  | "Kompetisi"
  | "Workshop"
  | "Ekskul"
  | "Pendaftaran";

export interface CalendarEvent {
  id: string;
  title: string;
  event_type: CalendarEventType;
  start_date: string;
  end_date?: string | null;
  time_label: string;
  location: string;
  description: string;
  status: "Terjadwal" | "Berlangsung" | "Selesai" | "Dibuka";
}

export type GalleryCategory =
  | "Kompetisi"
  | "Ekskul"
  | "Workshop"
  | "Karya Siswa";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image_url: string;
  event_date?: string | null;
  location?: string | null;
  caption: string;
}

export type RegistrationStatus =
  | "Menunggu Verifikasi"
  | "Terverifikasi"
  | "Ditolak";

export interface RegistrationPayload {
  registration_code: string;
  competition_id?: string;
  competition_title: string;
  team_name: string;
  school_name: string;
  level_code: LevelCode;
  level_label: string;
  category_name: string;
  coach_name: string;
  whatsapp: string;
  email?: string;
  members: string[];
  pricing_tier: "Early Bird" | "Normal";
  amount: number;
  payment_proof_url?: string | null;
  status: RegistrationStatus;
  notes?: string;
  created_at?: string;
}
