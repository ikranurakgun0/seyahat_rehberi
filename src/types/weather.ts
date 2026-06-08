/**
 * OpenWeatherMap API yanıtından türetilen hava durumu veri modeli.
 * DetailScreen üst kartında gösterilir.
 */
export type WeatherData = {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  visibility: number;
};
