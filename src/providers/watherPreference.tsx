import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { WeatherPreferenceState, WeatherSource } from "../types";

const WeatherPreferenceContext = createContext<WeatherPreferenceState | null>(
  null
);

export function WeatherPreferenceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [source, setSource] = useState<WeatherSource>("geo");
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  useEffect(() => {
    const defaultCity =
      typeof window !== "undefined"
        ? localStorage.getItem("defaultCity")
        : null;
    if (defaultCity) {
      setSelectedCity(defaultCity);
      setSource("default");
    }
  }, []);

  useEffect(() => {
    const onDefaultCityChanged = (e: Event) => {
      const ce = e as CustomEvent;
      const city = (ce?.detail?.city as string | undefined) ?? null;
      const fromStorage = localStorage.getItem("defaultCity");
      const final = city || fromStorage || null;
      if (final) {
        setSelectedCity(final);
        setSource("default");
      }
    };
    window.addEventListener(
      "default-city-changed",
      onDefaultCityChanged as EventListener
    );
    return () =>
      window.removeEventListener(
        "default-city-changed",
        onDefaultCityChanged as EventListener
      );
  }, []);

  const setSearchCity = useCallback((city: string) => {
    if (city?.trim()) {
      setSelectedCity(city.trim());
      setSource("search");
    }
  }, []);

  const clearOverride = useCallback(() => {
    const defaultCity = localStorage.getItem("defaultCity");
    if (defaultCity) {
      setSelectedCity(defaultCity);
      setSource("default");
    } else {
      setSelectedCity(null);
      setSource("geo");
    }
  }, []);

  const value = useMemo(
    () => ({ source, selectedCity, setSearchCity, clearOverride }),
    [source, selectedCity, setSearchCity, clearOverride]
  );

  return (
    <WeatherPreferenceContext.Provider value={value}>
      {children}
    </WeatherPreferenceContext.Provider>
  );
}

export function useWeatherPreference() {
  const ctx = useContext(WeatherPreferenceContext);
  if (!ctx)
    throw new Error(
      "useWeatherPreference must be used within WeatherPreferenceProvider"
    );
  return ctx;
}
