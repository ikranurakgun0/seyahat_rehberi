import { useCallback, useEffect, useState } from 'react';

import type { City } from '@/data/mockCities';
import { fetchWeatherForCity } from '@/services/weatherApi';
import type { WeatherData } from '@/types/weather';

/**
 * DetailScreen için hava durumu verisini yöneten özel hook.
 * Ekran açıldığında API isteğini tetikler ve yükleme durumunu izler.
 */
export function useWeather(city: City) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Şehir için hava durumu verisini API'den çeker.
   */
  const loadWeather = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherForCity(city);
      setWeather(data);
    } catch {
      setError('Hava durumu yüklenemedi.');
    } finally {
      setLoading(false);
    }
  }, [city]);

  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  return { weather, loading, error, refresh: loadWeather };
}
