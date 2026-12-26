"use client";

import { useState } from "react";
import { Lock, LogIn, ShieldCheck } from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export function LoginView({ onAuthenticated }: { onAuthenticated: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured || !supabase) {
      onAuthenticated(email || "admin@roboonegroup.com");
      return;
    }

    setLoading(true);
    const { data, error: authErr } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (authErr || !data.user) {
      setError(authErr?.message || "Email atau password salah.");
      return;
    }
    onAuthenticated(data.user.email || email);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-carbon px-4">
      <div className="w-full max-w-md rounded-3xl border-2 border-slate-700 bg-carbon-soft p-8 text-white shadow-[8px_8px_0_0_#FF4D1C]">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal text-white">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal">
              admin.roboonegroup.com
            </p>
            <h1 className="font-display text-2xl font-bold">RoboOne CMS</h1>
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-400">
          Masuk untuk mengelola profil, rekening pembayaran, kalender, galeri
          kegiatan, dan verifikasi pendaftar ROBOONE CUP 2027.
        </p>

        {!isSupabaseConfigured && (
          <div className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
            <strong>Mode Pratinjau Aktif:</strong> Supabase belum dikonfigurasi
            di <code>.env.local</code>. Klik tombol di bawah untuk langsung
            mencoba seluruh fitur CMS.
          </div>
        )}

        {error && (
          <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Email Admin
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@roboonegroup.com"
              required={isSupabaseConfigured}
              className="w-full rounded-xl border border-slate-700 bg-carbon px-4 py-3 text-sm text-white outline-none focus:border-signal"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required={isSupabaseConfigured}
              className="w-full rounded-xl border border-slate-700 bg-carbon px-4 py-3 text-sm text-white outline-none focus:border-signal"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-signal px-5 py-3.5 text-sm font-bold text-white transition hover:bg-orange-600 disabled:opacity-60"
          >
            <LogIn className="h-4 w-4" />
            {loading
              ? "Memverifikasi..."
              : isSupabaseConfigured
                ? "Masuk ke Panel Admin"
                : "Buka CMS (Mode Pratinjau)"}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-center gap-2 font-mono text-[10px] text-slate-500">
          <Lock className="h-3.5 w-3.5" />
          <span>Dilindungi Cloudflare Access + Supabase Auth (noindex)</span>
        </div>
      </div>
    </div>
  );
}
