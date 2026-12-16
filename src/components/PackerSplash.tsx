"use client";

import { useEffect, useState } from "react";

export default function PackerSplash() {
  const [phase, setPhase] = useState<"show" | "fade" | "done">("show");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("fade"), 850);
    const t2 = setTimeout(() => setPhase("done"), 1250);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-[#0F2233] transition-opacity duration-400 ${
        phase === "fade" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center animate-bounce">
        <div
          className="flex h-28 w-28 items-center justify-center rounded-3xl p-2 shadow-2xl ring-4 ring-[#F56A00]/40"
          style={{ backgroundColor: "#FFFFFF" }}
        >
          <img
            src="/images/packer-wave.jpg"
            alt="Packer"
            className="h-24 w-24 object-contain select-none"
          />
        </div>
      </div>
      <div className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white">
        Trust Your <span className="text-[#F56A00]">Local</span>
      </div>
      <div className="mt-1.5 text-xs font-medium tracking-wide text-slate-300">
        81 Provinces · 100% Local
      </div>
    </div>
  );
}
