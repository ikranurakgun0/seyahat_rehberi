import type { City } from '@/data/mockCities';
import type { WeatherData } from '@/types/weather';

const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * OpenWeatherMap API anahtarını ortam değişkeninden okur.
 * .env dosyasına EXPO_PUBLIC_OPENWEATHER_API_KEY eklenmelidir.
 */
function getApiKey(): string | undefined {
  return process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;
}

/**
 * API yanıtını uygulama içi WeatherData modeline dönüştürür.
 */
function mapApiResponse(data: Record<string, unknown>): WeatherData {
  const main = data.main as Record<string, number>;
  const wind = data.wind as Record<string, number>;
  const weather = (data.weather as Array<Record<string, string>>)[0];

  return {
    temperature: Math.round(main.temp),
    feelsLike: Math.round(main.feels_like),
    humidity: main.humidity,
    windSpeed: Math.round(wind.speed * 3.6),
    description: weather.description,
    icon: weather.icon,
    visibility: Math.round(((data.visibility as number) ?? 10000) / 1000),
  };
}

/**
 * Şehir mock verisinden yedek hava durumu nesnesi üretir.
 * API anahtarı yoksa veya istek başarısız olursa kullanılır.
 */
function buildFallbackWeather(city: City): WeatherData {
  return {
    temperature: city.temperature,
    feelsLike: city.temperature - 2,
    humidity: city.humidity,
    windSpeed: city.wind,
    description: city.condition.toLowerCase(),
    icon: '02d',
    visibility: 10,
  };
}

/**
 * OpenWeatherMap üzerinden şehrin anlık hava durumunu getirir.
 * API anahtarı tanımlı değilse mock veriye düşer.
 */
export async function fetchWeatherForCity(city: City): Promise<WeatherData> {
  const apiKey = getApiKey();

  if (!apiKey) {
    return buildFallbackWeather(city);
  }

  const query = encodeURIComponent(`${city.name},${city.country}`);
  const url = `${OPENWEATHER_BASE_URL}?q=${query}&appid=${apiKey}&units=metric&lang=tr`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Hava durumu isteği başarısız: ${response.status}`);
    }

    const data = (await response.json()) as Record<string, unknown>;
    return mapApiResponse(data);
  } catch {
    return buildFallbackWeather(city);
  }
}

/**
 * OpenWeatherMap ikon kodundan görsel URL üretir.
 */
export function getWeatherIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

/** searchCityWeather sonuç tipi: başarı durumunda şehir + hava verisi, hata durumunda sebep. */
export type CitySearchResult =
  | { success: true; city: City; weather: WeatherData }
  | { success: false; error: 'no_api_key' | 'not_found' | 'network_error' };

/**
 * Şehir adına göre OpenWeatherMap'te arama yapar.
 * Sonuç olarak hem şehir hem de hava durumu bilgisini döner.
 * API anahtarı yoksa no_api_key hatası döner.
 */
export async function searchCityWeather(cityName: string): Promise<CitySearchResult> {
  const apiKey = getApiKey();
  if (!apiKey) return { success: false, error: 'no_api_key' };

  const query = encodeURIComponent(cityName);
  const url = `${OPENWEATHER_BASE_URL}?q=${query}&appid=${apiKey}&units=metric&lang=tr`;

  try {
    const response = await fetch(url);
    if (response.status === 404) return { success: false, error: 'not_found' };
    if (!response.ok) return { success: false, error: 'network_error' };

    const data = (await response.json()) as Record<string, unknown>;
    const weather = mapApiResponse(data);

    const city: City = {
      id: `user-${Date.now()}`,
      name: data.name as string,
      country: (data.sys as Record<string, string>).country,
      temperature: weather.temperature,
      condition: weather.description,
      humidity: weather.humidity,
      wind: weather.windSpeed,
    };

    return { success: true, city, weather };
  } catch {
    return { success: false, error: 'network_error' };
  }
}
