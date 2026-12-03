"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  Landmark,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import bundledTcmbCache from "@/data/tcmb-cache.json";
import { getApiUrl } from "@/lib/native";
import { Language, TcmbPayload } from "@/types/guide";

interface CurrencyDrawerProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
}

const QUICK_AMOUNTS = [10, 50, 100, 200, 500];

export default function CurrencyDrawer({
  isOpen,
  language,
  onClose,
}: CurrencyDrawerProps) {
  const [data, setData] = useState<TcmbPayload | null>(
    bundledTcmbCache as TcmbPayload
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedCode, setSelectedCode] = useState<string>("EUR");
  const [direction, setDirection] = useState<"toTry" | "fromTry">("toTry");
  const [amountStr, setAmountStr] = useState<string>("100");
  const [quotedTryStr, setQuotedTryStr] = useState<string>("");

  const fetchRates = useCallback(async (force = false) => {
    const url = getApiUrl(force ? "/api/currency?refresh=1" : "/api/currency");
    if (!url) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(url);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Kur bilgisi alınamadı");
      setData(json as TcmbPayload);
    } catch {
      // Keep bundled TCMB cache when offline
      if (!bundledTcmbCache) {
        setError(
          language === "tr"
            ? "TCMB kurları şu anda yüklenemedi."
            : "Could not load Central Bank rates right now."
        );
      }
    } finally {
      setIsLoading(false);
    }
  }, [language]);

  useEffect(() => {
    if (isOpen) {
      fetchRates(false);
    }
  }, [isOpen, fetchRates]);

  const activeRate = useMemo(() => {
    if (!data?.rates?.length) return null;
    return (
      data.rates.find((r) => r.code === selectedCode) ?? data.rates[0] ?? null
    );
  }, [data, selectedCode]);

  const amount = Number.parseFloat(amountStr.replace(",", ".")) || 0;

  // Conversion calculations based on official TCMB rates
  const officialTryValue = useMemo(() => {
    if (!activeRate || amount <= 0) return 0;
    const mid = (activeRate.banknoteBuying + activeRate.banknoteSelling) / 2;
    return direction === "toTry" ? amount * mid : amount / mid;
  }, [activeRate, amount, direction]);

  // Fair cash exchange office range when converting foreign -> TRY (typically -2.5% to +0.5% around TCMB)
  const fairMinTry = useMemo(() => {
    if (!activeRate || amount <= 0 || direction !== "toTry") return 0;
    return amount * activeRate.banknoteBuying * 0.975;
  }, [activeRate, amount, direction]);

  const fairMaxTry = useMemo(() => {
    if (!activeRate || amount <= 0 || direction !== "toTry") return 0;
    return amount * activeRate.banknoteSelling * 1.005;
  }, [activeRate, amount, direction]);

  // Scam / Quote checker verdict
  const scamCheck = useMemo(() => {
    const quoted = Number.parseFloat(quotedTryStr.replace(",", "."));
    if (
      !activeRate ||
      amount <= 0 ||
      direction !== "toTry" ||
      !Number.isFinite(quoted) ||
      quoted <= 0
    ) {
      return null;
    }

    const tcmbExpected = amount * activeRate.banknoteBuying;
    const diffPct = ((tcmbExpected - quoted) / tcmbExpected) * 100;
    const lossTry = tcmbExpected - quoted;

    if (diffPct <= 3) {
      return {
        level: "fair" as const,
        diffPct,
        lossTry,
        title:
          language === "tr"
            ? "Adil ve Güvenli Kur"
            : "Fair & Safe Exchange Rate",
        desc:
          language === "tr"
            ? "Teklif edilen tutar T.C. Merkez Bankası resmi kuruna çok yakın."
            : "This quote is very close to the official Central Bank of Turkey rate.",
      };
    }
    if (diffPct <= 7) {
      return {
        level: "caution" as const,
        diffPct,
        lossTry,
        title:
          language === "tr"
            ? "Yüksek Komisyon / Fark Var"
            : "High Spread / Commission",
        desc:
          language === "tr"
            ? `Resmi kura göre yaklaşık %${diffPct.toFixed(1)} (≈ ${Math.round(lossTry).toLocaleString("tr-TR")} ₺) daha düşük teklif alıyorsunuz. Başka bir büroya sormanız önerilir.`
            : `This quote is ~${diffPct.toFixed(1)}% (≈ ${Math.round(lossTry).toLocaleString()} ₺) below the official rate. Check another booth.`,
      };
    }
    return {
      level: "danger" as const,
      diffPct,
      lossTry,
      title:
        language === "tr"
          ? "DİKKAT! Aşırı Kur Farkı"
          : "WARNING! Severe Rate Rip-off",
      desc:
        language === "tr"
          ? `T.C. Merkez Bankası kuruna göre %${diffPct.toFixed(1)} (≈ ${Math.round(lossTry).toLocaleString("tr-TR")} ₺) kayıp görünüyor! İşlemi onaylamadan buradan uzaklaşın.`
          : `You would lose ~${diffPct.toFixed(1)}% (≈ ${Math.round(lossTry).toLocaleString()} ₺) compared to the official rate. Walk away!`,
    };
  }, [quotedTryStr, activeRate, amount, direction, language]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[920] flex justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#14212E] leading-tight">
                {language === "tr"
                  ? "TCMB Döviz & Güvenli Kur"
                  : "Central Bank FX & Scam Shield"}
              </h2>
              <p className="text-[11px] text-slate-500">
                {data
                  ? `${language === "tr" ? "Resmi TCMB Bülteni" : "Official TCMB"}: ${data.date}`
                  : language === "tr"
                    ? "Türkiye Cumhuriyet Merkez Bankası"
                    : "Central Bank of the Republic of Turkey"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => fetchRates(true)}
              disabled={isLoading}
              title={language === "tr" ? "TCMB'den yenile" : "Refresh from TCMB"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-[#14212E] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-[#14212E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto custom-scroll p-5 space-y-4">
          {error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-semibold text-rose-700">
              {error}
            </div>
          )}

          {/* Converter Card */}
          {activeRate && (
            <div className="rounded-3xl bg-gradient-to-br from-[#0F2233] to-[#1A354D] p-5 text-white shadow-xl space-y-4">
              <div className="flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-bold text-emerald-200 ring-1 ring-emerald-300/30">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {language === "tr"
                    ? "TCMB Resmi Referans"
                    : "Official TCMB Reference"}
                </span>
                <span className="font-mono text-white/75">
                  1 {activeRate.code} ≈ {activeRate.forexSelling.toFixed(2)} ₺
                </span>
              </div>

              {/* Input & Currency Selector */}
              <div className="flex items-center gap-2">
                <div className="flex-1">
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-white/60 mb-1">
                    {direction === "toTry"
                      ? language === "tr"
                        ? "Bozdurulacak Tutar"
                        : "Amount to Exchange"
                      : language === "tr"
                        ? "Türk Lirası Tutarı (₺)"
                        : "Turkish Lira (₺)"}
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={amountStr}
                    onChange={(e) => setAmountStr(e.target.value)}
                    className="w-full rounded-xl bg-white/12 border border-white/20 px-3.5 py-2.5 text-lg font-extrabold text-white outline-none focus:border-[#F56A00]"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setDirection((d) =>
                        d === "toTry" ? "fromTry" : "toTry"
                      )
                    }
                    title={language === "tr" ? "Yönü değiştir" : "Swap direction"}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F56A00] text-white shadow-sm transition hover:bg-[#e06000] cursor-pointer"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="w-28">
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-white/60 mb-1">
                    {language === "tr" ? "Para Birimi" : "Currency"}
                  </label>
                  <select
                    value={selectedCode}
                    onChange={(e) => {
                      setSelectedCode(e.target.value);
                      setQuotedTryStr("");
                    }}
                    className="w-full h-11 rounded-xl bg-white/12 border border-white/20 px-2.5 text-sm font-bold text-white outline-none focus:border-[#F56A00]"
                  >
                    {data?.rates.map((r) => (
                      <option
                        key={r.code}
                        value={r.code}
                        className="text-[#14212E]"
                      >
                        {r.code} ({r.symbol})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Quick Tourist Amount Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {QUICK_AMOUNTS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmountStr(String(val))}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                      amount === val
                        ? "bg-white text-[#14212E]"
                        : "bg-white/10 text-white/80 hover:bg-white/20"
                    }`}
                  >
                    {direction === "toTry"
                      ? `${activeRate.symbol}${val}`
                      : `${val} ₺`}
                  </button>
                ))}
              </div>

              {/* Result Display */}
              <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                <div className="text-[11px] text-white/70">
                  {language === "tr"
                    ? "TCMB Resmi Karşılığı"
                    : "Official TCMB Value"}
                </div>
                <div className="mt-0.5 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  {direction === "toTry"
                    ? `${officialTryValue.toLocaleString("tr-TR", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })} ₺`
                    : `${activeRate.symbol}${officialTryValue.toLocaleString(
                        "tr-TR",
                        {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        }
                      )} ${activeRate.code}`}
                </div>

                {direction === "toTry" && amount > 0 && (
                  <div className="mt-2 pt-2 border-t border-white/10 text-[11px] text-emerald-200 flex items-center justify-between">
                    <span>
                      {language === "tr"
                        ? "Adil döviz bürosu aralığı:"
                        : "Fair cash booth range:"}
                    </span>
                    <strong className="font-mono">
                      {Math.round(fairMinTry).toLocaleString("tr-TR")} –{" "}
                      {Math.round(fairMaxTry).toLocaleString("tr-TR")} ₺
                    </strong>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Anti-Scam Quote Verifier */}
          {direction === "toTry" && activeRate && (
            <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#14212E]">
                <ShieldAlert className="w-4 h-4 text-[#D95D39]" />
                <span>
                  {language === "tr"
                    ? "Teklifi Kontrol Et (Dolandırıcılık Kalkanı)"
                    : "Scam Shield: Check Offered Quote"}
                </span>
              </div>

              <p className="text-[11px] leading-relaxed text-slate-500">
                {language === "tr"
                  ? `${amount} ${activeRate.code} için bir döviz bürosu veya satıcı size kaç ₺ teklif etti? Yazın, resmi kurla kıyaslayalım:`
                  : `How many ₺ did a booth or shop offer for ${amount} ${activeRate.code}? Enter it to check fairness:`}
              </p>

              <input
                type="text"
                inputMode="decimal"
                value={quotedTryStr}
                onChange={(e) => setQuotedTryStr(e.target.value)}
                placeholder={
                  language === "tr"
                    ? `Örn: ${Math.round(officialTryValue * 0.96)}`
                    : `e.g. ${Math.round(officialTryValue * 0.96)}`
                }
                className="w-full rounded-xl border border-slate-200 bg-[#FAF8F5] px-3 py-2 text-sm font-bold text-[#14212E] outline-none focus:border-[#D95D39] focus:bg-white"
              />

              {scamCheck && (
                <div
                  className={`rounded-xl p-3 text-xs flex items-start gap-2.5 ${
                    scamCheck.level === "fair"
                      ? "bg-emerald-50 border border-emerald-200 text-emerald-900"
                      : scamCheck.level === "caution"
                        ? "bg-amber-50 border border-amber-200 text-amber-950"
                        : "bg-rose-50 border border-rose-300 text-rose-950"
                  }`}
                >
                  {scamCheck.level === "fair" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                  ) : (
                    <AlertTriangle
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        scamCheck.level === "danger"
                          ? "text-rose-600"
                          : "text-amber-600"
                      }`}
                    />
                  )}
                  <div>
                    <div className="font-bold">{scamCheck.title}</div>
                    <p className="mt-0.5 leading-snug">{scamCheck.desc}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Official TCMB Rates Table */}
          {data && data.rates.length > 0 && (
            <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
                <span className="text-xs font-bold text-[#14212E]">
                  {language === "tr"
                    ? "Güncel TCMB Kurları"
                    : "Official TCMB Rates"}
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  {language === "tr" ? "Efektif Alış / Satış" : "Buy / Sell (₺)"}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {data.rates.slice(0, 10).map((rate) => {
                  const active = rate.code === selectedCode;
                  return (
                    <button
                      key={rate.code}
                      type="button"
                      onClick={() => setSelectedCode(rate.code)}
                      className={`flex w-full items-center justify-between px-4 py-2.5 text-left transition cursor-pointer ${
                        active ? "bg-[#FDF5F0]" : "hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-7 w-9 items-center justify-center rounded-lg text-[11px] font-extrabold ${
                            active
                              ? "bg-[#D95D39] text-white"
                              : "bg-slate-100 text-[#14212E]"
                          }`}
                        >
                          {rate.code}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-[#14212E]">
                            {language === "tr" ? rate.nameTr : rate.nameEn}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            1 {rate.code} ({rate.symbol})
                          </div>
                        </div>
                      </div>

                      <div className="text-right font-mono text-xs">
                        <div className="font-bold text-[#14212E]">
                          {rate.banknoteBuying.toFixed(2)} ₺
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {language === "tr" ? "Satış:" : "Sell:"}{" "}
                          {rate.banknoteSelling.toFixed(2)} ₺
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Anti-Scam Golden Rules */}
          <div className="rounded-2xl bg-[#FDF5F0] border border-[#F3D8C8] p-4 space-y-2">
            <h3 className="text-xs font-bold text-[#B84726]">
              {language === "tr"
                ? "Turistler İçin 4 Altın Güvenlik Kuralı"
                : "4 Golden Anti-Scam Rules in Turkey"}
            </h3>
            <ul className="space-y-1.5 text-[11px] leading-relaxed text-[#6B3220] list-disc pl-4">
              <li>
                {language === "tr"
                  ? "Kartla öderken POS cihazında daima 'TRY (₺)' seçin; EUR/USD seçmek %5–10 ekstra gizli kur farkı çıkarır."
                  : "Always choose 'TRY (₺)' on card terminals—paying in EUR/USD adds 5–10% hidden conversion fees."}
              </li>
              <li>
                {language === "tr"
                  ? "'%0 Komisyon' yazan tabelalara aldanmayın; gerçek kazancı düşük alış kurunda gizleyebilirler — yukarıdan kontrol edin."
                  : "Don't trust '0% Commission' signs blindly—check the actual quote against TCMB above."}
              </li>
              <li>
                {language === "tr"
                  ? "Havalimanlarında sadece ulaşım için küçük bir miktar bozdurun; büyük tutarları şehir merkezindeki lisanslı döviz bürolarından çevirin."
                  : "Exchange only small amounts at airports; use licensed city-center exchange offices for larger sums."}
              </li>
              <li>
                {language === "tr"
                  ? "Gişeden ayrılmadan önce mutlaka makbuz isteyin ve aldığınız banknotları sayın."
                  : "Always ask for a printed receipt and count your Turkish Lira notes before leaving the counter."}
              </li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}
