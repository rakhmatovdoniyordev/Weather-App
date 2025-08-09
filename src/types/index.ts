import { RefObject } from "react";

export type WeatherItem = {
  dt: number;
  dt_txt?: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    sea_level?: number;
    grnd_level?: number;
    humidity: number;
    temp_kf?: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  clouds?: { all: number };
  wind?: { speed: number; deg: number; gust?: number };
  visibility?: number;
  pop?: number;
  sys?: { pod?: "d" | "n" };
};

export type WeatherCardProps = {
  dataWeather: WeatherItem[];
  onSelect?: (item: WeatherItem) => void;
};

export interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  buttonRef: RefObject<HTMLButtonElement>;
}

export interface ForecastItem {
  dt_txt: string;
  [key: string]: any;
}

export type Coords = {
  lat: number;
  lon: number;
};

export type WeatherSource = "geo" | "default" | "search";

export type WeatherPreferenceState = {
  source: WeatherSource;
  selectedCity: string | null;
  setSearchCity: (city: string) => void;
  clearOverride: () => void;
};

export type Props = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  item?: WeatherItem | null;
};
