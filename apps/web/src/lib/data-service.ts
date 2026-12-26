import { supabase } from "./supabase";
import {
  DEFAULT_CALENDAR,
  DEFAULT_COMPETITION,
  DEFAULT_GALLERY,
  DEFAULT_SETTINGS,
} from "./seed-data";
import type {
  CalendarEvent,
  Competition,
  CompetitionCategory,
  GalleryItem,
  RegistrationPayload,
  SiteSettings,
} from "./types";

const LOCAL_REG_KEY = "roboone_demo_registrations";

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!supabase) return DEFAULT_SETTINGS;
  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .single();
    if (error || !data) return DEFAULT_SETTINGS;
    return data as SiteSettings;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getFeaturedCompetition(): Promise<Competition> {
  if (!supabase) return DEFAULT_COMPETITION;
  try {
    const { data: comp, error } = await supabase
      .from("competitions")
      .select("*")
      .eq("is_active", true)
      .order("is_featured", { ascending: false })
      .order("start_date", { ascending: true })
      .limit(1)
      .single();
    if (error || !comp) return DEFAULT_COMPETITION;

    const { data: categories } = await supabase
      .from("competition_categories")
      .select("*")
      .eq("competition_id", comp.id)
      .order("sort_order", { ascending: true });

    return {
      ...(comp as Omit<Competition, "categories">),
      categories:
        categories && categories.length > 0
          ? (categories as CompetitionCategory[])
          : DEFAULT_COMPETITION.categories,
    };
  } catch {
    return DEFAULT_COMPETITION;
  }
}

export async function getCalendarEvents(): Promise<CalendarEvent[]> {
  if (!supabase) return DEFAULT_CALENDAR;
  try {
    const { data, error } = await supabase
      .from("events_calendar")
      .select("*")
      .order("start_date", { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_CALENDAR;
    return data as CalendarEvent[];
  } catch {
    return DEFAULT_CALENDAR;
  }
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (!supabase) return DEFAULT_GALLERY;
  try {
    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .order("created_at", { ascending: false });
    if (error || !data || data.length === 0) return DEFAULT_GALLERY;
    return data as GalleryItem[];
  } catch {
    return DEFAULT_GALLERY;
  }
}

export async function submitRegistration(
  payload: RegistrationPayload,
  proofFile: File | null
): Promise<{
  success: boolean;
  mode: "supabase" | "demo";
  proofUrl?: string | null;
  error?: string;
}> {
  // Jika Supabase belum dikonfigurasi, simpan ke localStorage agar demo tetap interaktif
  if (!supabase) {
    try {
      let previewUrl: string | null = null;
      if (proofFile) {
        previewUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => resolve("");
          reader.readAsDataURL(proofFile);
        });
      }
      if (typeof window !== "undefined") {
        const existing = JSON.parse(
          window.localStorage.getItem(LOCAL_REG_KEY) || "[]"
        ) as RegistrationPayload[];
        existing.unshift({
          ...payload,
          payment_proof_url: previewUrl || null,
          created_at: new Date().toISOString(),
        });
        window.localStorage.setItem(LOCAL_REG_KEY, JSON.stringify(existing));
      }
      return { success: true, mode: "demo", proofUrl: previewUrl };
    } catch {
      return { success: true, mode: "demo" };
    }
  }

  try {
    let proofUrl: string | null = null;

    if (proofFile) {
      const ext = proofFile.name.split(".").pop() || "jpg";
      const filePath = `${payload.registration_code}-${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("payment-proofs")
        .upload(filePath, proofFile, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        return {
          success: false,
          mode: "supabase",
          error: `Gagal mengunggah bukti transfer: ${uploadError.message}`,
        };
      }

      const { data: pubData } = supabase.storage
        .from("payment-proofs")
        .getPublicUrl(filePath);
      proofUrl = pubData.publicUrl;
    }

    const { error: insertError } = await supabase
      .from("registrations")
      .insert({
        registration_code: payload.registration_code,
        competition_id: payload.competition_id || null,
        competition_title: payload.competition_title,
        team_name: payload.team_name,
        school_name: payload.school_name,
        level_code: payload.level_code,
        level_label: payload.level_label,
        category_name: payload.category_name,
        coach_name: payload.coach_name,
        whatsapp: payload.whatsapp,
        email: payload.email || null,
        members: payload.members,
        pricing_tier: payload.pricing_tier,
        amount: payload.amount,
        payment_proof_url: proofUrl,
        status: "Menunggu Verifikasi",
        notes: payload.notes || null,
      });

    if (insertError) {
      return {
        success: false,
        mode: "supabase",
        error: `Gagal menyimpan pendaftaran: ${insertError.message}`,
      };
    }

    return { success: true, mode: "supabase", proofUrl };
  } catch (err) {
    return {
      success: false,
      mode: "supabase",
      error:
        err instanceof Error
          ? err.message
          : "Terjadi kendala saat mengirim pendaftaran.",
    };
  }
}
