"use client";

import { Car, ExternalLink, Ticket, Wifi } from "lucide-react";
import type { Language } from "@/types/guide";
import { t } from "@/lib/i18n";

interface TravelerEssentialsCardProps {
  language: Language;
  cityName?: string;
  compact?: boolean;
}

export default function TravelerEssentialsCard({
  language,
  cityName,
  compact = false,
}: TravelerEssentialsCardProps) {
  if (process.env.NEXT_PUBLIC_IS_NATIVE_BUILD === "1") return null;

  const queryTarget = cityName ? `${cityName} Turkey` : "Turkey";
  const gygUrl = `https://www.getyourguide.com/s/?q=${encodeURIComponent(
    queryTarget
  )}`;
  const airaloUrl = "https://www.airalo.com/turkey-esim";
  const carsUrl = "https://www.discovercars.com/turkey";

  const items = [
    {
      id: "tours",
      href: gygUrl,
      icon: Ticket,
      iconBg: "bg-orange-50 text-[#D95D39]",
      title: cityName
        ? t(language, {
            tr: `${cityName} Turları & Biletler`,
            en: `${cityName} Tours & Tickets`,
            de: `${cityName} Touren & Tickets`,
            pl: `Wycieczki i bilety: ${cityName}`,
            ru: `Экскурсии и билеты: ${cityName}`,
            nl: `${cityName} Tours & Tickets`,
            lt: `${cityName} turai ir bilietai`,
          })
        : t(language, {
            tr: "Türkiye Turları & Müze Biletleri",
            en: "Turkey Tours & Skip-the-Line Tickets",
            de: "Türkei Touren & Tickets ohne Anstehen",
            pl: "Wycieczki po Turcji i bilety bez kolejki",
            ru: "Экскурсии по Турции и билеты без очереди",
            nl: "Turkije Tours & Skip-the-line Tickets",
            lt: "Turkijos turai ir bilietai be eilės",
          }),
      desc: t(language, {
        tr: "Rehberli turlar, balon, tekne ve hızlı giriş biletleri",
        en: "Guided tours, boat trips & skip-the-line entry",
        de: "Geführte Touren, Bootsfahrten & Schnelleinlass",
        pl: "Wycieczki z przewodnikiem, rejsy i szybkie wejście",
        ru: "Экскурсии с гидом, морские прогулки и билеты",
        nl: "Rondleidingen, boottochten & snelle toegang",
        lt: "Ekskursijos su gidu, plaukimai ir bilietai",
      }),
      cta: "GetYourGuide",
    },
    {
      id: "esim",
      href: airaloUrl,
      icon: Wifi,
      iconBg: "bg-sky-50 text-sky-700",
      title: t(language, {
        tr: "Türkiye eSIM (Anında İnternet)",
        en: "Turkey eSIM (Instant 5G Data)",
        de: "Türkei eSIM (Sofortiges Internet)",
        pl: "Turcja eSIM (Natychmiastowy internet)",
        ru: "eSIM для Турции (Интернет сразу)",
        nl: "Turkije eSIM (Direct internet)",
        lt: "Turkijos eSIM (Greitas internetas)",
      }),
      desc: t(language, {
        tr: "Havalimanında SIM aramadan 2 dakikada mobil internet",
        en: "Stay connected across all 81 provinces without roaming fees",
        de: "Ohne Roaming-Gebühren in allen 81 Provinzen online",
        pl: "Internet w całych 81 prowincjach bez opłat roamingowych",
        ru: "Связь во всех 81 провинциях без дорогого роуминга",
        nl: "Direct online in alle 81 provincies zonder roamingkosten",
        lt: "Ryšys visose 81 provincijose be tarptinklinio ryšio mokesčių",
      }),
      cta: "Airalo",
    },
    {
      id: "cars",
      href: carsUrl,
      icon: Car,
      iconBg: "bg-emerald-50 text-emerald-700",
      title: t(language, {
        tr: "Araç Kiralama Karşılaştır",
        en: "Compare Car Rentals",
        de: "Mietwagen vergleichen",
        pl: "Porównaj wynajem aut",
        ru: "Сравнить аренду авто",
        nl: "Huurauto's vergelijken",
        lt: "Palyginti automobilių nuomą",
      }),
      desc: t(language, {
        tr: "Havalimanı ve şehir içi en uygun fiyatlı araçlar",
        en: "Best airport & city road-trip deals across Turkey",
        de: "Beste Mietwagen-Angebote ab Flughafen & Stadt",
        pl: "Najlepsze oferty z lotnisk i miast w całej Turcji",
        ru: "Лучшие цены в аэропортах и городах Турции",
        nl: "Beste deals op luchthavens en in steden in Turkije",
        lt: "Geriausi pasiūlymai oro uostuose ir miestuose",
      }),
      cta: "DiscoverCars",
    },
  ];

  if (compact) {
    return (
      <div className="mt-4 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-[#FAF8F5] to-white p-3.5 shadow-2xs">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F2233]">
            {t(language, {
              tr: "Gezgin Araçları",
              en: "Traveler Essentials",
              de: "Reise-Essentials",
              pl: "Niezbędnik podróżnika",
              ru: "Полезно путешественнику",
              nl: "Reistips & Tools",
              lt: "Keliautojo įrankiai",
            })}
          </span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            Partner
          </span>
        </div>

        <div className="space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group flex items-center justify-between gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 transition hover:border-[#D95D39]/50 hover:shadow-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0F2233] truncate group-hover:text-[#D95D39] transition">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {item.desc}
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 text-slate-400 group-hover:text-[#D95D39]" />
              </a>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-2">
      <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-[#FAF8F5] to-[#FDF0EB]/40 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#0F2233]">
              {t(language, {
                tr: "Seyahatini Kolaylaştıran Araçlar",
                en: "Essential Tools for Your Turkey Trip",
                de: "Praktische Tools für deine Türkei-Reise",
                pl: "Niezbędne narzędzia w podróży po Turcji",
                ru: "Полезные сервисы для поездки по Турции",
                nl: "Handige tools voor je reis door Turkije",
                lt: "Naudingi įrankiai kelionei po Turkiją",
              })}
            </h2>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-semibold text-slate-500">
            Partner
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 transition hover:border-[#D95D39]/50 hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#0F2233] group-hover:text-[#D95D39] transition">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] font-bold text-[#D95D39]">
                  <span>{item.cta}</span>
                  <ExternalLink className="w-3.5 h-3.5 transition group-hover:translate-x-0.5" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
