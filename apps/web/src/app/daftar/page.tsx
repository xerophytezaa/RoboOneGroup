import { Suspense } from "react";
import { RegistrationForm } from "@/components/RegistrationForm";

export default function DaftarPage() {
  return (
    <div className="bg-blueprint-light min-h-screen py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-signal">
            Pendaftaran Online
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-carbon sm:text-5xl">
            Daftarkan Tim Anda di ROBOONE CUP 2027
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Lengkapi data tim, unggah bukti transfer Bank Jakarta UUS, dan
            dapatkan konfirmasi cepat langsung melalui WhatsApp Admin.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-2xl border-2 border-carbon bg-surface p-10 text-center font-mono text-sm text-slate-500">
              Memuat formulir pendaftaran...
            </div>
          }
        >
          <RegistrationForm />
        </Suspense>
      </div>
    </div>
  );
}
