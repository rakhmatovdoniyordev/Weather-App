import { useEffect, useState } from "react";
import { Coords } from "../types";

export const useGeolocation = () => {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation browserda mavjud emas");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      (err) => {
        setError("Joylashuvga ruxsat berilmadi yoki xatolik yuz berdi");
        console.error(err);
      }
    );
  }, []);

  return { coords, error };
};
