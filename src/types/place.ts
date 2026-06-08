/**
 * Harita ve liste bileşenlerinde kullanılan mekan kategorileri.
 */
export type PlaceCategory = 'tarihi' | 'müze' | 'restoran' | 'doğa';

/**
 * Gezilecek yer verisi için tip tanımı.
 * Şehir bazlı statik veri setinde ve AsyncStorage kayıtlarında kullanılır.
 */
export type Place = {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  category: PlaceCategory;
};

/**
 * Şehir merkezi koordinatları.
 * Haritanın ilk odak noktası olarak kullanılır.
 */
export type CityCoordinates = {
  latitude: number;
  longitude: number;
};
