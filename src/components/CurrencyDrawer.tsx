"use client";

import { t } from "@/lib/i18n";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import NumberFlow from "@number-flow/react";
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
          t(language, {"tr":"TCMB kurları şu anda yüklenemedi.","en":"Could not load Central Bank rates right now.","de":"Zentralbankkurse konnten nicht geladen werden.","pl":"Nie udało się pobrać kursów banku centralnego.","ru":"Не удалось загрузить курсы Центрального банка.","nl":"Kan centrale bankkoersen nu niet laden.","lt":"Nepavyko įkelti Centrinio banko kursų."})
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
          t(language, {"tr":"Adil ve Güvenli Kur","en":"Fair & Safe Exchange Rate","de":"Faire & sichere Wechselkurs","pl":"Uczciwy i bezpieczny kurs","ru":"Справедливый и безопасный курс","nl":"Eerlijke en veilige wisselkoers","lt":"Teisingas ir saugus kursas"}),
        desc:
          t(language, {"tr":"Teklif edilen tutar T.C. Merkez Bankası resmi kuruna çok yakın.","en":"This quote is very close to the official Central Bank of Turkey rate.","de":"Dieser Kurs liegt sehr nahe am offiziellen Kurs der türkischen Zentralbank.","pl":"Ta oferta jest bardzo bliska oficjalnego kursu Centralnego Banku Turcji.","ru":"Этот курс очень близок к официальному курсу Центрального банка Турции.","nl":"Deze koers ligt heel dicht bij de officiële koers van de Turkse Centrale Bank.","lt":"Šis kursas yra labai arti oficialaus Turkijos Centrinio Banko kursas."}),
      };
    }
    if (diffPct <= 7) {
      return {
        level: "caution" as const,
        diffPct,
        lossTry,
        title:
          t(language, {"tr":"Yüksek Komisyon / Fark Var","en":"High Spread / Commission","de":"Hohe Spanne / Provision","pl":"Wysoka marża / prowizja","ru":"Высокий спред / комиссия","nl":"Hoge marge / commissie","lt":"Didelis skirtumas / komisinis"}),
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
        t(language, {"tr":"DİKKAT! Aşırı Kur Farkı","en":"WARNING! Severe Rate Rip-off","de":"WARNUNG! Extreme Abzocke beim Kurs","pl":"OSTRZEŻENIE! Drastyczne zdzierstwo na kursie","ru":"ВНИМАНИЕ! Грабительский курс","nl":"WAARSCHUWING! Extreme koersafzetterij","lt":"ĮSPĖJIMAS! Didelis kurso apiplėšimas"}),
      desc:
        language === "tr"
          ? `T.C. Merkez Bankası kuruna göre %${diffPct.toFixed(1)} (≈ ${Math.round(lossTry).toLocaleString("tr-TR")} ₺) kayıp görünüyor! İşlemi onaylamadan buradan uzaklaşın.`
          : `You would lose ~${diffPct.toFixed(1)}% (≈ ${Math.round(lossTry).toLocaleString()} ₺) compared to the official rate. Walk away!`,
    };
  }, [quotedTryStr, activeRate, amount, direction, language]);

  return (
    <AnimatePresence>
    {isOpen && (
    <div className="fixed inset-0 z-[920] flex justify-end">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
      />

      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 360, damping: 34 }}
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-5 py-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#14212E] leading-tight">
              {t(language, {"tr":"TCMB Döviz & Güvenli Kur","en":"Central Bank FX & Scam Shield","de":"Zentralbank-Devisen & Betrugsschutz","pl":"Waluty Banku Centralnego i tarcza przed oszustwami","ru":"Валюты ЦБ и защита от мошенников","nl":"Centrale Bank FX & antifraudeschild","lt":"Centrinio banko valiuta ir apsauga nuo sukčiavimo"})}
            </h2>
            <p className="text-[11px] text-slate-500">
              {data
                ? `${t(language, {"tr":"Resmi TCMB Bülteni","en":"Official TCMB","de":"Offizielle TCMB","pl":"Oficjalny TCMB","ru":"Официальный TCMB","nl":"Officiële TCMB","lt":"Oficialus TCMB"})}: ${data.date}`
                : t(language, {"tr":"Türkiye Cumhuriyet Merkez Bankası","en":"Central Bank of the Republic of Turkey","de":"Zentralbank der Republik Türkei","pl":"Centralny Bank Republiki Turcji","ru":"Центральный банк Турецкой Республики","nl":"Centrale Bank van de Republiek Turkije","lt":"Turkijos Respublikos centrinis bankas"})}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => fetchRates(true)}
              disabled={isLoading}
              title={t(language, {"tr":"TCMB'den yenile","en":"Refresh from TCMB","de":"Von TCMB aktualisieren","pl":"Odśwież z TCMB","ru":"Обновить из TCMB","nl":"Vernieuwen van TCMB","lt":"Atnaujinti iš TCMB"})}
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
                  {t(language, {"tr":"TCMB Resmi Referans","en":"Official TCMB Reference","de":"Offizielle TCMB-Referenz","pl":"Oficjalne odniesienie TCMB","ru":"Официальный ориентир TCMB","nl":"Officiële TCMB-referentie","lt":"Oficiali TCMB nuoroda"})}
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
                      ? t(language, {"tr":"Bozdurulacak Tutar","en":"Amount to Exchange","de":"Umzutauschender Betrag","pl":"Kwota do wymiany","ru":"Сумма для обмена","nl":"Te wisselen bedrag","lt":"Keistina suma"})
                      : t(language, {"tr":"Türk Lirası Tutarı (₺)","en":"Turkish Lira (₺)","de":"Türkische Lira (₺)","pl":"Lira turecka (₺)","ru":"Турецкая лира (₺)","nl":"Turkse lira (₺)","lt":"Turkijos lira (₺)"})}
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
                    title={t(language, {"tr":"Yönü değiştir","en":"Swap direction","de":"Tauschrichtung","pl":"Odwróć kierunek","ru":"Поменять направление","nl":"Wissel richting","lt":"Apkeisti kryptį"})}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F56A00] text-white shadow-sm transition hover:bg-[#e06000] cursor-pointer"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="w-28">
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-white/60 mb-1">
                    {t(language, {"tr":"Para Birimi","en":"Currency","de":"Währung","pl":"Waluta","ru":"Валюта","nl":"Valuta","lt":"Valiuta"})}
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
                  {t(language, {"tr":"TCMB Resmi Karşılığı","en":"Official TCMB Value","de":"Offizieller TCMB-Wert","pl":"Oficjalna wartość TCMB","ru":"Официальное значение TCMB","nl":"Officiële TCMB-waarde","lt":"Oficiali TCMB vertė"})}
                </div>
                <div className="mt-0.5 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums text-white">
                  {direction === "toTry" ? (
                    <NumberFlow
                      value={Number.isFinite(officialTryValue) ? officialTryValue : 0}
                      locales="tr-TR"
                      format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
                      suffix=" ₺"
                    />
                  ) : (
                    <NumberFlow
                      value={Number.isFinite(officialTryValue) ? officialTryValue : 0}
                      locales="tr-TR"
                      format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
                      prefix={activeRate.symbol}
                      suffix={` ${activeRate.code}`}
                    />
                  )}
                </div>

                {direction === "toTry" && amount > 0 && (
                  <div className="mt-2 pt-2 border-t border-white/10 text-[11px] text-emerald-200 flex items-center justify-between">
                    <span>
                      {t(language, {"tr":"Adil döviz bürosu aralığı:","en":"Fair cash booth range:","de":"Faire Wechselstuben-Spanne:","pl":"Uczciwy zakres w kantorze:","ru":"Справедливый диапазон в обменниках:","nl":"Eerlijk bereik wisselkantoor:","lt":"Sąžiningas keityklų diapazonas:"})}
                    </span>
                    <strong className="tabular-nums font-bold">
                      <NumberFlow value={Math.round(fairMinTry)} locales="tr-TR" /> –{" "}
                      <NumberFlow value={Math.round(fairMaxTry)} locales="tr-TR" suffix=" ₺" />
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
                  {t(language, {"tr":"Teklifi Kontrol Et (Dolandırıcılık Kalkanı)","en":"Scam Shield: Check Offered Quote","de":"Betrugsschutz: Angebot prüfen","pl":"Tarcza przeciw oszustwom: Sprawdź ofertę","ru":"Защита от мошенников: Проверьте курс","nl":"Antifraudeschild: Controleer bod","lt":"Apsauga nuo sukčiavimo: patikrinkite pasiūlymą"})}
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
                  {t(language, {"tr":"Güncel TCMB Kurları","en":"Official TCMB Rates","de":"Offizielle TCMB-Kurse","pl":"Oficjalne kursy TCMB","ru":"Официальные курсы TCMB","nl":"Officiële TCMB-koersen","lt":"Oficialūs TCMB kursai"})}
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  {t(language, {"tr":"Efektif Alış / Satış","en":"Buy / Sell (₺)","de":"Kauf / Verkauf (₺)","pl":"Kupno / Sprzedaż (₺)","ru":"Покупка / Продажа (₺)","nl":"Kopen / Verkopen (₺)","lt":"Pirkti / Parduoti (₺)"})}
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
                          {t(language, {"tr":"Satış:","en":"Sell:","de":"Verkauf:","pl":"Sprzedaż:","ru":"Продажа:","nl":"Verkopen:","lt":"Parduoti:"})}{" "}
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
              {t(language, {"tr":"Turistler İçin 4 Altın Güvenlik Kuralı","en":"4 Golden Anti-Scam Rules in Turkey","de":"4 goldene Betrugsschutz-Regeln in der Türkei","pl":"4 złote zasady ochrony przed oszustwami w Turcji","ru":"4 золотых правила против мошенничества в Турции","nl":"4 gouden antifraunderegels in Turkije","lt":"4 auksinės taisyklės prieš sukčiavimą Turkijoje"})}
            </h3>
            <ul className="space-y-1.5 text-[11px] leading-relaxed text-[#6B3220] list-disc pl-4">
              <li>
                {t(language, {"tr":"Kartla öderken POS cihazında daima 'TRY (₺)' seçin; EUR/USD seçmek %5–10 ekstra gizli kur farkı çıkarır.","en":"Always choose 'TRY (₺)' on card terminals—paying in EUR/USD adds 5–10% hidden conversion fees.","de":"Wählen Sie am Kartenterminal immer „TRY (₺)“ – die Zahlung in EUR/USD verursacht 5–10 % versteckte Gebühren.","pl":"Na terminalu zawsze wybieraj „TRY (₺)” – płatność w EUR/USD dodaje 5–10% ukrytych opłat.","ru":"Всегда выбирайте «TRY (₺)» на терминалах — оплата в EUR/USD добавляет 5–10% скрытых комиссий.","nl":"Kies op betaalterminals altijd 'TRY (₺)'—betalen in EUR/USD voegt 5-10% verborgen kosten toe.","lt":"Mokėjimo terminale visada rinkitės „TRY (₺)“ – mokant EUR/USD pridedami 5–10 % paslėpti mokesčiai."})}
              </li>
              <li>
                {t(language, {"tr":"'%0 Komisyon' yazan tabelalara aldanmayın; gerçek kazancı düşük alış kurunda gizleyebilirler — yukarıdan kontrol edin.","en":"Don't trust '0% Commission' signs blindly—check the actual quote against TCMB above.","de":"Vertrauen Sie nicht blind Schildern mit „0 % Provision“ – prüfen Sie den Kurs mit dem TCMB-Wert oben.","pl":"Nie wierz ślepo w napisy „0% prowizji” – porównaj rzeczywistą ofertę z TCMB powyżej.","ru":"Не верьте слепо вывескам «0% комиссии» — сверяйте реальный курс с TCMB выше.","nl":"Vertrouw niet blind op '0% commissie'-borden—vergelijk de werkelijke koers met de TCMB hierboven.","lt":"Aklai nepasitikėkite iškabomis „0% komisinis“ – patikrinkite faktinį kursą su TCMB aukščiau."})}
              </li>
              <li>
                {t(language, {"tr":"Havalimanlarında sadece ulaşım için küçük bir miktar bozdurun; büyük tutarları şehir merkezindeki lisanslı döviz bürolarından çevirin.","en":"Exchange only small amounts at airports; use licensed city-center exchange offices for larger sums.","de":"Tauschen Sie am Flughafen nur kleine Beträge; nutzen Sie für größere Summen lizenzierte Wechselstuben im Stadtzentrum.","pl":"Wymieniaj tylko małe kwoty na lotniskach; większe sumy wymieniaj w licencjonowanych kantorach w centrum.","ru":"Меняйте в аэропорту только небольшие суммы; для крупных используйте лицензированные обменники в центре.","nl":"Wissel alleen kleine bedragen op luchthavens; gebruik vergunde wisselkantoren in het centrum voor grotere bedragen.","lt":"Oro uostuose keiskite tik mažas sumas; didesnėms sumoms naudokite licencijuotas keityklas miesto centre."})}
              </li>
              <li>
                {t(language, {"tr":"Gişeden ayrılmadan önce mutlaka makbuz isteyin ve aldığınız banknotları sayın.","en":"Always ask for a printed receipt and count your Turkish Lira notes before leaving the counter.","de":"Verlangen Sie immer einen Beleg und zählen Sie Ihre Lira-Scheine nach, bevor Sie den Schalter verlassen.","pl":"Zawsze proś o wydruk i przelicz banknoty lir przed odejściem od okienka.","ru":"Всегда берите чек и пересчитывайте лиры, не отходя от кассы.","nl":"Vraag altijd om een geprinte bon en tel je Turkse lira's voordat je de balie verlaat.","lt":"Visada paprašykite spausdinto kvitų ir suskaičiuokite liros banknotus prieš palikdami kasą."})}
              </li>
            </ul>
          </div>
        </div>
      </motion.aside>
    </div>
    )}
    </AnimatePresence>
  );
}
