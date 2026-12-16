"use client";

import { useEffect, useState } from "react";

export default function PackerSplash() {
  const [phase, setPhase] = useState<"show" | "fade" | "done">("show");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("tyl_splash_seen") === "1") {
        setPhase("done");
        return;
      }
      sessionStorage.setItem("tyl_splash_seen", "1");
    } catch {
      // ignore storage errors
    }

    const t1 = setTimeout(() => setPhase("fade"), 1050);
    const t2 = setTimeout(() => setPhase("done"), 1480);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[1000] flex flex-col items-center justify-center overflow-hidden transition-all duration-500 ease-out ${
        phase === "fade"
          ? "opacity-0 scale-[1.03] pointer-events-none"
          : "opacity-100 scale-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 42%, #19354E 0%, #0F2233 55%, #08131E 100%)",
      }}
    >
      <style>{`
        @keyframes tylPopIn {
          0% { opacity: 0; transform: scale(0.76) translateY(14px); }
          65% { opacity: 1; transform: scale(1.04) translateY(-2px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes tylFadeUp {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes tylRadar {
          0% { opacity: 0.55; transform: scale(0.92); }
          100% { opacity: 0; transform: scale(1.65); }
        }
        @keyframes tylProgress {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
      `}</style>

      {/* Ambient burnt-orange glow */}
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl opacity-20"
        style={{ background: "#F56A00" }}
      />

      {/* Center Packer badge with radar ring */}
      <div className="relative flex items-center justify-center">
        <div
          className="pointer-events-none absolute h-32 w-32 rounded-[2rem] border border-[#F56A00]/60"
          style={{ animation: "tylRadar 1.15s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
        />
        <div
          className="relative flex h-28 w-28 items-center justify-center rounded-[1.75rem] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/25"
          style={{
            backgroundColor: "#FFFFFF",
            animation: "tylPopIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards",
          }}
        >
          <img
            src="/images/packer-wave.jpg"
            alt="Packer"
            className="h-24 w-24 object-contain select-none"
          />
        </div>
      </div>

      {/* Brand Wordmark */}
      <div
        className="mt-6 font-[family-name:var(--font-display)] text-[1.75rem] font-bold tracking-tight text-white opacity-0"
        style={{
          animation: "tylFadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.18s forwards",
        }}
      >
        Trust Your <span className="text-[#F56A00]">Local</span>
      </div>

      {/* Subtitle */}
      <div
        className="mt-1.5 text-xs font-medium tracking-[0.16em] uppercase text-slate-300/90 opacity-0"
        style={{
          animation: "tylFadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.3s forwards",
        }}
      >
        Travel Guide · 100% Local
      </div>

      {/* Sleek progress bar */}
      <div
        className="mt-6 h-[3px] w-28 overflow-hidden rounded-full bg-white/10 opacity-0"
        style={{
          animation: "tylFadeUp 0.4s ease-out 0.35s forwards",
        }}
      >
        <div
          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#F56A00] to-amber-300"
          style={{
            animation: "tylProgress 0.85s cubic-bezier(0.4, 0, 0.2, 1) 0.2s forwards",
          }}
        />
      </div>
    </div>
  );
}
