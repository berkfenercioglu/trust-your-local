"use client";

import { useState } from "react";
import { KeyRound, Lock, LogOut, ShieldCheck, X } from "lucide-react";
import { Language } from "@/types/guide";

interface AdminLoginModalProps {
  isOpen: boolean;
  isAdmin: boolean;
  language: Language;
  onLoginSuccess: () => void;
  onLogout: () => Promise<void>;
  onClose: () => void;
}

export default function AdminLoginModal({
  isOpen,
  isAdmin,
  language,
  onLoginSuccess,
  onLogout,
  onClose,
}: AdminLoginModalProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(
          data.error ||
            (language === "tr" ? "Şifre hatalı." : "Invalid password.")
        );
        return;
      }

      setPassword("");
      onLoginSuccess();
      onClose();
    } catch {
      setError(
        language === "tr" ? "Bağlantı hatası oluştu." : "Connection error."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[980] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-900/10">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                isAdmin
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-[#FDF0EB] text-[#D95D39]"
              }`}
            >
              {isAdmin ? (
                <ShieldCheck className="w-5 h-5" />
              ) : (
                <Lock className="w-5 h-5" />
              )}
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#14212E]">
                {isAdmin
                  ? language === "tr"
                    ? "Admin Modu Aktif"
                    : "Admin Mode Active"
                  : language === "tr"
                    ? "Admin Girişi"
                    : "Admin Login"}
              </h2>
              <p className="text-[11px] text-slate-500">Trust Your Local</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-[#14212E] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          {isAdmin ? (
            <div className="space-y-4">
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200/80 p-3.5 text-xs leading-relaxed text-emerald-900">
                {language === "tr"
                  ? "Şu an yetkili admin olarak giriş yaptın. Mekan, yemek, tarih, ortam bilgisi, ulaşım kartı ve şehir kapaklarını düzenleyebilirsin."
                  : "You are signed in as admin. All editing and content creation tools are unlocked."}
              </div>

              <button
                type="button"
                onClick={async () => {
                  await onLogout();
                  onClose();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-rose-700 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>
                  {language === "tr"
                    ? "Admin Çıkışı Yap (Ziyaretçi Moduna Dön)"
                    : "Log Out (Switch to Visitor View)"}
                </span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <p className="text-xs leading-relaxed text-slate-600">
                {language === "tr"
                  ? "İçerik ekleme ve düzenleme araçları yalnızca yöneticiye açıktır. Devam etmek için admin şifreni gir:"
                  : "Content editing tools are restricted to the site admin. Enter your admin password:"}
              </p>

              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  autoFocus
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    language === "tr" ? "Admin şifresi..." : "Admin password..."
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#FAF8F5] py-2.5 pl-10 pr-3 text-sm text-[#14212E] outline-none focus:border-[#D95D39] focus:bg-white"
                />
              </div>

              {error && (
                <p className="text-xs font-semibold text-rose-600">{error}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-[#14212E] py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1f3347] disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting
                  ? language === "tr"
                    ? "Kontrol ediliyor..."
                    : "Verifying..."
                  : language === "tr"
                    ? "Giriş Yap"
                    : "Sign In"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
