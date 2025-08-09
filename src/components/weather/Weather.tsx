import { useQuery } from "@tanstack/react-query";
import { useGeolocation } from "../../hooks/useGeolocation";
import { request } from "../../api";
import WeatherCard from "../weatherCard/WeatherCard";
import { motion } from "framer-motion";
import type { ForecastItem, WeatherItem } from "../../types/index";

import { FiMapPin, FiWind, FiLoader } from "react-icons/fi";
import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiSprinkle,
  WiThunderstorm,
  WiSnow,
  WiFog,
  WiThermometer,
  WiHumidity,
  WiBarometer,
} from "react-icons/wi";
import { useWeatherPreference } from "../../providers/watherPreference";
import React, { useState } from "react";
import WeatherDetailsModal from "../weatherDetailModal/WeatherDetailModal";

function formatUzDate(dtTxt?: string): string {
  if (!dtTxt) return "";
  const iso = dtTxt.replace(" ", "T") + "Z";
  const date = new Date(iso);
  return new Intl.DateTimeFormat("uz-UZ", {
    weekday: "short",
    year: "numeric",
    day: "numeric",
    month: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

const todayIcon = (main?: string, isDay?: boolean) => {
  const c = "h-10 w-10 md:h-12 md:w-12";
  switch (main?.toLowerCase()) {
    case "clear":
      return <WiDaySunny className={c} />;
    case "clouds":
      return <WiCloud className={c} />;
    case "rain":
      return <WiRain className={c} />;
    case "drizzle":
      return <WiSprinkle className={c} />;
    case "thunderstorm":
      return <WiThunderstorm className={c} />;
    case "snow":
      return <WiSnow className={c} />;
    case "mist":
    case "fog":
    case "haze":
      return <WiFog className={c} />;
    default:
      return isDay ? <WiDaySunny className={c} /> : <WiCloud className={c} />;
  }
};

const todayGradient = (main?: string) => {
  const darkOverride = "dark:from-neutral-900 dark:to-neutral-800/90";
  const base = `bg-gradient-to-br text-white shadow-xl shadow-black/10 dark:shadow-black/30 border overflow-hidden rounded-3xl ${darkOverride}`;
  switch (main?.toLowerCase()) {
    case "clear":
      return `${base} from-sky-300 to-cyan-500 ${darkOverride}`;
    case "clouds":
      return `${base} from-slate-300 to-slate-500 ${darkOverride}`;
    case "rain":
    case "drizzle":
      return `${base} from-sky-400 to-cyan-600 ${darkOverride}`;
    case "thunderstorm":
      return `${base} from-indigo-500 to-purple-700 ${darkOverride}`;
    case "snow":
      return `${base} from-cyan-200 to-slate-200 ${darkOverride}`;
    case "mist":
    case "fog":
    case "haze":
      return `${base} from-zinc-300 to-zinc-500 ${darkOverride}`;
    default:
      return `${base} from-sky-300 to-emerald-400 ${darkOverride}`;
  }
};

const Weather = () => {
  const { coords, error: geoError } = useGeolocation();
  const { selectedCity, source } = useWeatherPreference();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<WeatherItem | null>(null);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["weather", source, selectedCity, coords],
    enabled: source === "geo" ? !!coords : !!selectedCity,
    queryFn: async () => {
      if (source === "geo") {
        const response = await request.get("/forecast", {
          params: {
            lat: coords?.lat,
            lon: coords?.lon,
          },
        });
        return response.data as {
          list: ForecastItem[];
          city?: { name?: string };
        };
      } else {
        const response = await request.get("/forecast", {
          params: {
            q: selectedCity!,
          },
        });
        return response.data as {
          list: ForecastItem[];
          city?: { name?: string };
        };
      }
    },
  });

  const dailyForecast = data?.list?.filter((item) =>
    item.dt_txt.includes("12:00:00")
  );

  const cityName = data?.city?.name ?? "Your location";

  const today = (data?.list?.[0] ?? null) as unknown as WeatherItem | null;
  const w = today?.weather?.[0];
  const isDay = today?.sys?.pod !== "n";

  const temp = Math.round(today?.main?.temp ?? 0);
  const feels = Math.round(today?.main?.feels_like ?? 0);
  const tmin = Math.round(today?.main?.temp_min ?? temp);
  const tmax = Math.round(today?.main?.temp_max ?? temp);
  const humidity = today?.main?.humidity ?? 0;
  const wind = Math.round((today?.wind?.speed ?? 0) * 10) / 10;
  const pressure = today?.main?.pressure;
  const visibilityKm = Math.max(
    0,
    Math.round(((today?.visibility ?? 0) / 1000) * 10) / 10
  );
  const pop = Math.round((today?.pop ?? 0) * 100);
  const timeStr = formatUzDate(today?.dt_txt);

  return (
    <>
      <section>
        <div className="container mx-auto pb-5 px-4">
          <div className="rounded-3xl p-6 md:p-8 backdrop-blur-sm relative overflow-hidden border bg-gradient-to-b from-[#75d3ff71] to-sky-100/40 dark:from-neutral-900 dark:to-neutral-800/90">
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-cyan-300/30 dark:bg-neutral-700/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-sky-300/25 dark:bg-neutral-700/30 blur-3xl" />

            <div className="relative">
              <div className="w-full text-center mb-6 md:mb-8">
                <h3 className="text-2xl md:text-3xl text-sky-900/80 dark:text-white/90 font-serif font-medium">
                  Weather forecast for
                </h3>
                <p className="flex items-center justify-center gap-2 text-sky-900 dark:text-white text-3xl md:text-5xl font-mono font-bold">
                  <FiMapPin className="h-7 w-7 md:h-9 md:w-9 text-sky-700/90 dark:text-white/90" />
                  {cityName}
                </p>
              </div>

              {isLoading && (
                <div className="flex items-center justify-center py-16">
                  <div className="flex items-center gap-3 text-sky-900 dark:text-white">
                    <FiLoader className="h-6 w-6 animate-spin" />
                    <span>Getting location...</span>
                  </div>
                </div>
              )}

              {geoError && (
                <div className="mb-6 rounded-2xl border p-4 bg-sky-50/80 text-sky-900 dark:bg-neutral-900/70 dark:text-white">
                  <div className="font-semibold mb-1">Geolokatsiya</div>
                  <div>
                    {geoError} Iltimos, brauzer sozlamalaridan joylashuvga
                    ruxsat bering.
                  </div>
                </div>
              )}

              {isError && (
                <div className="mb-6 rounded-2xl border p-4 bg-sky-50/80 text-sky-900 dark:bg-neutral-900/70 dark:text-white">
                  <div className="font-semibold mb-1">
                    Maʼlumotlarni yuklashda xatolik
                  </div>
                  <div>
                    {(error as Error)?.message ?? "Nomaʼlum xatolik yuz berdi."}
                  </div>
                </div>
              )}

              {!isLoading && !data && !coords && !selectedCity && !geoError && (
                <div className="mb-6 rounded-2xl border p-4 bg-sky-50/80 text-sky-900 dark:bg-neutral-900/70 dark:text-white">
                  <div className="font-semibold mb-1">Shahar tanlanmagan</div>
                  <div>
                    Iltimos, Sozlamalardan default shaharni tanlang yoki
                    yuqoridan shahar qidiring.
                  </div>
                </div>
              )}

              {!isLoading && today ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="mb-6 md:mb-8"
                >
                  <div className={todayGradient(w?.main)}>
                    <div className="p-6 md:p-8 relative">
                      <motion.div
                        className="absolute -top-12 -right-12 size-28 md:size-36 rounded-full bg-white/25 dark:bg-white/10 blur-2xl"
                        transition={{
                          duration: 4,
                          repeatType: "mirror",
                        }}
                      />
                      <motion.div
                        className="absolute -bottom-16 -left-16 size-28 md:size-36 rounded-full bg-white/15 dark:bg-white/10 blur-2xl"
                        transition={{
                          duration: 5,
                          repeatType: "mirror",
                          delay: 0.5,
                        }}
                      />

                      <div className="relative z-10">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <motion.div
                              animate={{ y: [0, -6, 0] }}
                              transition={{
                                duration: 3,
                                repeat: Infinity,
                                repeatType: "mirror",
                                ease: "easeInOut",
                              }}
                            >
                              {todayIcon(w?.main, isDay)}
                            </motion.div>
                            <div>
                              <p className="text-white/90 text-sm">
                                Today's weather · {timeStr}
                              </p>
                              <p className="text-xl md:text-2xl font-semibold capitalize">
                                {w?.description ?? "Ob-havo"}
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-5xl md:text-6xl font-extrabold leading-none">
                              {temp}
                              <span className="text-white/80 text-2xl align-super">
                                °
                              </span>
                            </div>
                            <div className="text-white/90 text-sm flex items-center gap-1 justify-end mt-1">
                              <WiThermometer className="h-5 w-5" />
                              <span>Feeling: {feels}°</span>
                            </div>
                            <div className="mt-1 flex gap-2 justify-end">
                              <span className="px-2 py-0.5 rounded-full bg-white/25">
                                Min {tmin}°
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-white/25">
                                Max {tmax}°
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                          <div className="rounded-xl px-3 py-3 bg-white/40 dark:bg-neutral-800/100">
                            <div className="flex items-center gap-2 text-sm">
                              <WiHumidity className="h-5 w-5" />
                              Moisture
                            </div>
                            <div className="mt-2">
                              <div className="h-2 w-full rounded-full bg-white/25 dark:bg-neutral-700/50 overflow-hidden">
                                <div
                                  className="h-full bg-white/90 dark:bg-neutral-300 rounded-full"
                                  style={{ width: `${humidity}%` }}
                                />
                              </div>
                              <p className="text-sm mt-1">{humidity}%</p>
                            </div>
                          </div>

                          <div className="rounded-xl px-3 py-3 bg-white/40 dark:bg-neutral-800/100">
                            <div className="flex items-center gap-2 text-sm">
                              <FiWind className="h-4 w-4" />
                              The wind
                            </div>
                            <p className="text-lg font-bold mt-2">{wind} m/s</p>
                            <p className="text-xs text-white/90">
                              Directions: {today?.wind?.deg ?? 0}°
                            </p>
                            {typeof today?.wind?.gust === "number" && (
                              <p className="text-xs text-white/90 mt-0.5">
                                Gust: {today.wind.gust} m/s
                              </p>
                            )}
                          </div>

                          <div className="rounded-xl px-3 py-3 bg-white/40 dark:bg-neutral-800/100">
                            <div className="flex items-center gap-2 text-sm">
                              <WiBarometer className="h-5 w-5" />
                              Pressure
                            </div>
                            <p className="text-lg font-bold mt-2">
                              {pressure} hPa
                            </p>
                            <span className="inline-flex mt-1 px-2 py-0.5 rounded-full bg-white/25 text-white text-xs">
                              POP {pop}%
                            </span>
                          </div>

                          <div className="rounded-xl px-3 py-3 bg-white/40 dark:bg-neutral-800/100">
                            <div className="flex items-center gap-2 text-sm">
                              <FiMapPin className="h-4 w-4" />
                              Location
                            </div>
                            <p className="text-sm mt-2">{cityName}</p>
                            <p className="text-xs text-white/90">
                              View: {visibilityKm} km
                            </p>
                          </div>

                          <div className="rounded-xl px-3 py-3 bg-white/40 dark:bg-neutral-800/100">
                            <div className="text-sm">S. degree</div>
                            <p className="text-lg font-bold mt-2">
                              {today?.main?.sea_level ?? "-"}
                            </p>
                            <p className="text-xs text-white/90">hPa</p>
                          </div>

                          <div className="rounded-xl px-3 py-3 bg-white/40 dark:bg-neutral-800/100">
                            <div className="text-sm">Y. degree</div>
                            <p className="text-lg font-bold mt-2">
                              {today?.main?.grnd_level ?? "-"}
                            </p>
                            <p className="text-xs text-white/90">hPa</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                !isLoading && (
                  <div className="mb-6 md:mb-8">
                    <div className="relative rounded-3xl overflow-hidden border bg-sky-50/60 dark:bg-neutral-900/60">
                      <div className="p-6 md:p-8">
                        <div className="h-6 w-40 rounded-md bg-sky-100/60 dark:bg-neutral-800/50 animate-pulse" />
                        <div className="mt-4 flex items-center gap-4">
                          <div className="h-12 w-12 rounded-full bg-sky-100/60 dark:bg-neutral-800/50 animate-pulse" />
                          <div className="h-12 w-40 rounded-md bg-sky-100/60 dark:bg-neutral-800/50 animate-pulse" />
                        </div>
                        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                          {Array.from({ length: 6 }).map((_, i) => (
                            <div
                              key={i}
                              className="h-16 rounded-xl bg-sky-100/60 dark:bg-neutral-800/60 animate-pulse"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              )}

              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-48 md:h-56 rounded-2xl bg-sky-100/60 dark:bg-neutral-800/60 animate-pulse"
                    />
                  ))}
                </div>
              ) : (
                <>
                  <WeatherCard
                    dataWeather={(dailyForecast as WeatherItem[]) ?? []}
                    onSelect={(item) => {
                      setSelected(item);
                      setOpen(true);
                    }}
                  />
                  <WeatherDetailsModal
                    open={open}
                    onOpenChange={setOpen}
                    item={selected}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default React.memo(Weather);
