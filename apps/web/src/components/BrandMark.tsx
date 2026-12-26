import Image from "next/image";
import logoRoboOne from "@/app/icon.png";

export function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative flex h-9 w-9 items-center justify-center rounded-lg border-2 ${dark
          ? "border-signal bg-signal text-white"
          : "border-carbon bg-carbon text-white"
          }`}
      >
        <Image
          src={logoRoboOne}
          alt="Logo RoboOne"
          width={40}
          height={40}
          className="h-full w-full rounded-[10px] object-cover"
        />
        {/* <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="6"
            width="16"
            height="12"
            rx="3"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <circle cx="9.5" cy="12" r="1.8" fill={dark ? "#0F1419" : "#FF4D1C"} />
          <circle cx="14.5" cy="12" r="1.8" fill={dark ? "#0F1419" : "#FF4D1C"} />
          <path
            d="M12 6V2.5M9 18V21M15 18V21"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg> */}
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-tight ${dark ? "text-white" : "text-carbon"
            }`}
        >
          ROBO<span className="text-signal">ONE</span>
        </span>
        <span
          className={`font-mono text-[9px] uppercase tracking-[0.18em] ${dark ? "text-slate-400" : "text-slate-500"
            }`}
        >
          Akademi Robotik Indonesia
        </span>
      </span>
    </span>
  );
}
