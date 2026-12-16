"use client";

import { useEffect, useState } from "react";

export default function PackerSplash() {
  const [phase, setPhase] = useState<"show" | "exit" | "done">("show");

  useEffect(() => {
    // Hide native Capacitor splash immediately so our animated splash is visible on Android/iOS
    import("@capacitor/splash-screen")
      .then(({ SplashScreen }) => SplashScreen.hide().catch(() => {}))
      .catch(() => {});

    try {
      if (sessionStorage.getItem("tyl_splash_seen") === "1") {
        setPhase("done");
        return;
      }
      sessionStorage.setItem("tyl_splash_seen", "1");
    } catch {
      // ignore storage errors
    }

    const t1 = setTimeout(() => setPhase("exit"), 1750);
    const t2 = setTimeout(() => setPhase("done"), 2250);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[1000] flex items-center justify-center overflow-hidden bg-[#0F2233] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "exit"
          ? "opacity-0 -translate-y-6 scale-[1.03] pointer-events-none"
          : "opacity-100 translate-y-0 scale-100"
      }`}
    >
      <style>{`
        /* 1. Orange circle expands from center dot to full screen, then settles into navy */
        @keyframes tylCircleExpand {
          0% { transform: scale(0); opacity: 1; }
          45% { transform: scale(1.15); opacity: 1; }
          70% { transform: scale(26); opacity: 1; }
          100% { transform: scale(26); opacity: 0.08; }
        }

        /* 2. Icon springs in at center, then slides left to make room for wordmark */
        @keyframes tylIconSpring {
          0% { opacity: 0; transform: scale(0.4) translateX(0); }
          35% { opacity: 1; transform: scale(1.08) translateX(0); }
          55% { opacity: 1; transform: scale(1) translateX(0); }
          100% { opacity: 1; transform: scale(1) translateX(0); }
        }

        /* 3. Wordmark smoothly expands width & slides out from behind the icon */
        @keyframes tylWordmarkReveal {
          0% { max-width: 0px; opacity: 0; transform: translateX(-18px); margin-left: 0px; }
          50% { max-width: 0px; opacity: 0; transform: translateX(-18px); margin-left: 0px; }
          100% { max-width: 240px; opacity: 1; transform: translateX(0); margin-left: 16px; }
        }

        /* 4. Tagline fades up softly */
        @keyframes tylTaglineUp {
          0%, 65% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Expanding burnt-orange circle morph */}
      <div
        className="pointer-events-none absolute h-24 w-24 rounded-full bg-[#F56A00]"
        style={{
          animation:
            "tylCircleExpand 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        }}
      />

      {/* Center Smart-Animate Logo Lockup: [Icon] -> [Icon] Trust Your Local */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex items-center justify-center">
          <div
            className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[1.35rem] shadow-[0_20px_50px_rgba(0,0,0,0.45)] ring-2 ring-white/25"
            style={{
              backgroundColor: "#0F2233",
              animation:
                "tylIconSpring 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both",
            }}
          >
            <img
              src="/icon-512.png"
              alt="Trust Your Local"
              className="h-full w-full object-cover select-none"
            />
          </div>

          <div
            className="overflow-hidden whitespace-nowrap"
            style={{
              animation:
                "tylWordmarkReveal 1.05s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both",
            }}
          >
            <div className="font-[family-name:var(--font-display)] text-[1.75rem] font-bold leading-tight tracking-tight text-white">
              Trust Your <span className="text-[#F56A00]">Local</span>
            </div>
            <div
              className="mt-0.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-slate-300/90"
              style={{
                animation:
                  "tylTaglineUp 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards",
              }}
            >
              Travel Guide
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
