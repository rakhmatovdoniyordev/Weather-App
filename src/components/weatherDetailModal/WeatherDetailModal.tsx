import * as React from "react";
import { createPortal } from "react-dom";
import type { Props, WeatherItem } from "../../types";

function toKm(m?: number) {
  if (!m && m !== 0) return "—";
  return `${(m / 1000).toFixed(1)} km`;
}
function toPercent(v?: number) {
  if (v === undefined || v === null) return "—";
  return `${Math.round(v * 100)}%`;
}
function degToCompass(deg?: number) {
  if (deg === undefined || deg === null) return "—";
  const dirs = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ];
  const idx = Math.round((deg % 360) / 22.5) % 16;
  return `${dirs[idx]} (${deg}°)`;
}
function formatDate(item?: WeatherItem | null) {
  if (!item) return "—";
  if (item.dt_txt) {
    const d = new Date(item.dt_txt.replace(" ", "T") + "Z");
    return `${d.toLocaleDateString("uz-UZ", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })} ${d.toLocaleTimeString("uz-UZ", {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  }
  if (item.dt) {
    const d = new Date(item.dt * 1000);
    return `${d.toLocaleDateString("uz-UZ", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })} ${d.toLocaleTimeString("uz-UZ", {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  }
  return "—";
}

const WeatherDetailsModal = ({
  open = false,
  onOpenChange,
  item = null,
}: Props) => {
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!mounted || !open) return null;

  const w = item?.weather?.[0];
  const isDay = item?.sys?.pod !== "n";

  const Badge = ({ children }: { children: React.ReactNode }) => (
    <span className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
      {children}
    </span>
  );
  const Separator = () => (
    <div
      className="h-px w-full bg-neutral-200 dark:bg-neutral-800"
      aria-hidden="true"
    />
  );

  return createPortal(
    <>
      <div
        className="fixed w-full  inset-0 z-[100] bg-black/60 backdrop-blur-sm"
        onClick={() => onOpenChange?.(false)}
      />
      <div
        role="dialog"
        className="absolute z-[101] left-1/2 -translate-x-1/2"
        style={{
          top: `${scrollY + window.innerHeight / 2}px`,
          transform: "translate(-50%, -50%)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          ref={contentRef}
          tabIndex={-1}
          className="w-[calc(100vw-2rem)] max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl border border-neutral-200 bg-white p-5 shadow-xl outline-none dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="mb-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <h2 className="truncate text-lg font-semibold dark:text-white">
                  {(w?.main ?? "—") + " — " + (w?.description ?? "—")}
                </h2>
                {w?.icon ? (
                  <img
                    src={`https://openweathermap.org/img/wn/${w.icon}@2x.png`}
                    alt="Weather icon"
                    width={40}
                    height={40}
                    className="shrink-0"
                  />
                ) : null}
              </div>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
              <Badge>{isDay ? "Daytime" : "Night"}</Badge>
              <span className="truncate">{formatDate(item)}</span>
            </div>
          </div>

          <Separator />

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border p-3 dark:border-neutral-800">
              <div className="text-sm text-neutral-500 dark:text-neutral-100">
                Temperature
              </div>
              <div className="text-xl font-semibold dark:text-white">
                {item ? Math.round(item.main?.temp ?? 0) : "—"}°C
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-100">
                Feeling: {item ? Math.round(item.main?.feels_like ?? 0) : "—"}°C
              </div>
            </div>

            <div className="rounded-lg border p-3 dark:border-neutral-800">
              <div className="text-sm text-neutral-500 dark:text-neutral-100">
                Min / Max
              </div>
              <div className="text-xl font-semibold dark:text-white">
                {item ? Math.round(item.main?.temp_min ?? 0) : "—"}°C /{" "}
                {item ? Math.round(item.main?.temp_max ?? 0) : "—"}°C
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-100">
                Δ: {item?.main?.temp_kf ?? 0}
              </div>
            </div>

            <div className="rounded-lg border p-3 dark:border-neutral-800">
              <div className="text-sm text-neutral-500 dark:text-neutral-100">
                Moisture
              </div>
              <div className="text-xl font-semibold dark:text-white">
                {item?.main?.humidity ?? "—"}%
              </div>
            </div>

            <div className="rounded-lg border p-3 dark:border-neutral-800">
              <div className="text-sm text-neutral-500 dark:text-neutral-100">
                Wind speed
              </div>
              <div className="text-xl font-semibold dark:text-white">
                {item?.wind?.speed !== undefined
                  ? `${item.wind.speed} m/s`
                  : "—"}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-100">
                Direction: {degToCompass(item?.wind?.deg)}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-100">
                Storm: (gust):{" "}
                {item?.wind?.gust !== undefined ? `${item.wind.gust} m/s` : "—"}
              </div>
            </div>

            <div className="rounded-lg border p-3 dark:border-neutral-800">
              <div className="text-sm text-neutral-500 dark:text-neutral-100">
                View
              </div>
              <div className="text-xl font-semibold dark:text-white">
                {toKm(item?.visibility)}
              </div>
            </div>

            <div className="rounded-lg border p-3 dark:border-neutral-800">
              <div className="text-sm text-neutral-500 dark:text-neutral-100">
                Precipitation risk
              </div>
              <div className="text-xl font-semibold dark:text-white">
                {toPercent(item?.pop)}
              </div>
            </div>

            <div className="rounded-lg border p-3 dark:border-neutral-800">
              <div className="text-sm text-neutral-500 dark:text-neutral-100">
                Pressure
              </div>
              <div className="text-xl font-semibold dark:text-white">
                {item?.main?.pressure ?? "—"} hPa
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-100">
                Sea level: {item?.main?.sea_level ?? "—"} hPa
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-100">
                Ground level: {item?.main?.grnd_level ?? "—"} hPa
              </div>
            </div>

            <div className="rounded-lg border p-3 dark:border-neutral-800">
              <div className="text-sm text-neutral-500 dark:text-neutral-100">
                Cloudiness
              </div>
              <div className="text-xl font-semibold dark:text-white">
                {item?.clouds?.all ?? 0}%
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => onOpenChange?.(false)}
              className="inline-flex h-9 items-center justify-center rounded-md bg-neutral-900 px-4 text-sm font-medium text-white hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 dark:focus:ring-neutral-600"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
};

export default React.memo(WeatherDetailsModal);
