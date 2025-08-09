import * as React from "react";
import { motion } from "framer-motion";
import type { WeatherCardProps } from "../../types";

const IMG_SUN =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vecteezy_sun-on-transparent-background_19781530%201-bKzw9YcvDvLt3BMU0h4vCUmKlQ26PX.png" as const;
const IMG_CLOUDS =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vecteezy_cloudy-on-transparent-background_19781556%201-JuhwQiQS0UAf9lXAEPcTwKGXOqEATl.png" as const;
const IMG_RAIN =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vecteezy_rain-on-transparent-background_19781571%201-3f31FruvwlUBLJpyuJCPzdDKlG7cH6.png" as const;
const IMG_WINDY_CLOUD =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vecteezy_windy-cloud-on-transparent-background_19552646%201-X6lyCV7DOPUsqfVBOst9fx0tCQrBSv.png" as const;
const IMG_WIND =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/wind-CsCtzFIlS0Nt0u1Gsy1vwSdccv3jFG.png" as const;
const IMG_WINDY_SUNNY =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vecteezy_windy-sunny-on-transparent-background_19552638%201-EmbMfxaSsbfSPjqdGX5GVwar4uR3wD.png" as const;
const IMG_CLOUDY_RAIN_SUN =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vecteezy_cloudy-rain-on-transparent-background_19781539%201-OKozSKSfWEfxOn6l7Yw3ZQbSA4injH.png" as const;

function getMainImage(main?: string, isDay?: boolean) {
  const m = (main || "").toLowerCase();
  switch (m) {
    case "clear":
      return { src: IMG_SUN, alt: "Sunny" };
    case "clouds":
      return { src: IMG_CLOUDS, alt: "Cloudy" };
    case "rain":
      return { src: IMG_RAIN, alt: "Rain" };
    case "drizzle":
      return { src: IMG_RAIN, alt: "Drizzle" };
    case "thunderstorm":
      return { src: IMG_CLOUDY_RAIN_SUN, alt: "Thunderstorm" };
    case "snow":
      return { src: IMG_CLOUDS, alt: "Snow" };
    case "mist":
    case "fog":
    case "haze":
      return { src: IMG_WINDY_CLOUD, alt: "Fog/Mist" };
    default:
      return isDay
        ? { src: IMG_SUN, alt: "Clear" }
        : { src: IMG_CLOUDS, alt: "Clouds" };
  }
}

function getAccentImage(main?: string) {
  const m = (main || "").toLowerCase();
  switch (m) {
    case "clear":
      return { src: IMG_WINDY_SUNNY, alt: "Sunny wind" };
    case "clouds":
    case "mist":
    case "fog":
    case "haze":
      return { src: IMG_WINDY_CLOUD, alt: "Windy cloud" };
    case "rain":
    case "drizzle":
    case "thunderstorm":
      return { src: IMG_WIND, alt: "Wind" };
    default:
      return { src: IMG_WIND, alt: "Wind" };
  }
}

function getCardGradient(main?: string) {
  const base =
    "bg-gradient-to-br text-slate-900 dark:text-white border rounded-3xl";
  const darkOverride = "dark:from-neutral-900 dark:to-neutral-800/90";
  switch ((main || "").toLowerCase()) {
    case "clear":
      return `${base} from-amber-200 to-orange-400 ${darkOverride}`;
    case "clouds":
      return `${base} from-slate-200 to-slate-400 ${darkOverride}`;
    case "rain":
      return `${base} from-sky-400 to-cyan-600 ${darkOverride}`;
    case "drizzle":
      return `${base} from-sky-300 to-cyan-500 ${darkOverride}`;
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
}

const WeatherCard = ({ dataWeather = [], onSelect }: WeatherCardProps) => {
  const tilt = 8;

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = e.currentTarget as HTMLDivElement;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rX = (py - 0.5) * -2 * tilt;
    const rY = (px - 0.5) * 2 * tilt;
    card.style.setProperty("--rX", `${rX}deg`);
    card.style.setProperty("--rY", `${rY}deg`);
    card.style.setProperty("--s", `1`);
    const glare = card.querySelector(".js-glare") as HTMLDivElement | null;
    if (glare) {
      glare.style.backgroundImage = `radial-gradient(400px 280px at ${
        px * 100
      }% ${
        py * 100
      }%, rgba(255,255,255,0.12), rgba(255,255,255,0.06) 30%, transparent 60%)`;
    }
  }

  function onLeave(e: React.MouseEvent<HTMLDivElement>) {
    const card = e.currentTarget as HTMLDivElement;
    card.style.setProperty("--rX", `0deg`);
    card.style.setProperty("--rY", `0deg`);
    card.style.setProperty("--s", `1`);
    const glare = card.querySelector(".js-glare") as HTMLDivElement | null;
    if (glare) {
      glare.style.backgroundImage =
        "radial-gradient(400px 280px at 50% 50%, rgba(255,255,255,0.12), rgba(255,255,255,0.06) 30%, transparent 60%)";
    }
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        {dataWeather?.map((item, idx) => {
          const main = item?.weather?.[0]?.main;
          const isDay = item?.sys?.pod !== "n";
          const primary = getMainImage(main, isDay);
          const accent = getAccentImage(main);
          return (
            <motion.div
              key={(item as any)?.dt_txt || (item as any)?.dt || idx}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              onClick={() => onSelect?.(item)}
              className={`relative w-full h-[310px] ${getCardGradient(
                main
              )} border-white/70 dark:border-white/10 cursor-pointer`}
              aria-label="Weather card"
              style={{
                transformStyle: "preserve-3d",
                transform:
                  "perspective(1000px) rotateX(var(--rX, 0deg)) rotateY(var(--rY, 0deg)) scale(var(--s, 1))",
                transition: "transform 220ms cubic-bezier(.2,.8,.2,1)",
                willChange: "transform",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-3xl"
                style={{
                  background:
                    "radial-gradient(120% 80% at 50% 0%, rgba(255,255,255,0.08), rgba(255,255,255,0.02) 40%, rgba(0,0,0,0.3) 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="js-glare pointer-events-none absolute inset-0 rounded-3xl mix-blend-screen"
                style={{
                  backgroundImage:
                    "radial-gradient(400px 280px at 50% 50%, rgba(255,255,255,0.12), rgba(255,255,255,0.06) 30%, transparent 60%)",
                  transition: "background-image 120ms linear",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
                style={{
                  width: 160,
                  height: 160,
                  background:
                    "radial-gradient(closest-side, rgba(255,215,128,0.18), rgba(0,0,0,0))",
                  transform: "translateZ(10px)",
                }}
              />
              <div className="relative z-10 h-full flex flex-col items-center justify-between py-8">
                <div
                  className="text-3xl font-semibold tracking-wide text-white"
                  style={{ transform: "translateZ(24px)" }}
                >
                  {item?.weather?.[0]?.description ?? "—"}
                </div>
                <div className="text-xs font-medium opacity-80 text-white">
                  {item?.dt_txt
                    ? new Date(item?.dt_txt).toLocaleDateString("uz-UZ", {
                        weekday: "short",
                        month: "numeric",
                        day: "numeric",
                        year: "numeric",
                      })
                    : item?.dt
                    ? new Date(item.dt * 1000).toLocaleDateString("uz-UZ", {
                        weekday: "short",
                        month: "numeric",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "—"}
                </div>
                <div
                  className="relative h-24 w-24"
                  style={{ transform: "translateZ(40px)" }}
                >
                  <motion.img
                    src={primary.src}
                    alt={primary.alt}
                    width={96}
                    height={96}
                    className="absolute inset-0 m-auto select-none"
                    initial={{ y: 0, rotate: 0, opacity: 0.98 }}
                    animate={{
                      y: [-2, -6, -2],
                      rotate: [0, 4, 0],
                      opacity: [0.95, 1, 0.95],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    draggable={false}
                  />
                  <motion.img
                    src={accent.src}
                    alt={accent.alt}
                    width={72}
                    height={72}
                    className="absolute inset-0 m-auto select-none"
                    initial={{ x: 0, opacity: 0.9 }}
                    animate={{ x: [-2, 2, -2], opacity: [0.85, 1, 0.85] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.2,
                    }}
                    style={{ translateY: 18 }}
                    draggable={false}
                  />
                </div>
                <motion.div
                  className="text-4xl font-semibold tracking-tight text-white"
                  style={{ transform: "translateZ(26px)" }}
                  initial={{ letterSpacing: "0.01em", opacity: 0.95 }}
                  whileHover={{ letterSpacing: "0.02em", opacity: 1 }}
                  transition={{ type: "spring", stiffness: 160, damping: 18 }}
                >
                  {Math.round(item?.main?.temp ?? 0)}°C
                </motion.div>
              </div>
              <div
                aria-hidden="true"
                className="absolute -inset-px rounded-[26px] pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03))",
                  mask: "linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)",
                  WebkitMask:
                    "linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                  padding: 1,
                  opacity: 0.6,
                }}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default React.memo(WeatherCard);
