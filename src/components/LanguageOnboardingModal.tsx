"use client";

import { SUPPORTED_LANGUAGES } from "@/lib/i18n";
import type { Language } from "@/types/guide";

interface LanguageOnboardingModalProps {
  isOpen: boolean;
  onSelect: (lang: Language) => void;
}

export default function LanguageOnboardingModal({
  isOpen,
  onSelect,
}: LanguageOnboardingModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[950] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-2xl">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#FDF5F0] ring-2 ring-[#F56A00]/25">
          <img
            src="/images/packer-wave.jpg"
            alt="Packer — Trust Your Local"
            className="h-20 w-20 object-contain mix-blend-multiply select-none"
          />
        </div>

        <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2233]">
          Welcome to Trust Your Local!
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Choose your preferred language to explore all 81 provinces of Turkey.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2">
          {[
            ...SUPPORTED_LANGUAGES.filter((l) => l.code === "en"),
            ...SUPPORTED_LANGUAGES.filter((l) => l.code !== "en"),
          ].map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onSelect(item.code)}
              className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-2.5 text-xs font-bold transition cursor-pointer ${
                item.code === "en"
                  ? "col-span-2 border-[#D95D39] bg-[#D95D39] text-white shadow-sm hover:bg-[#c24d2b]"
                  : "border-slate-200 bg-[#FAF8F5] text-[#0F2233] hover:border-[#D95D39]/50 hover:bg-[#FDF0EB]"
              }`}
            >
              <span className="text-base">{item.flag}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
