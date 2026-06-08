import type { CityCoordinates, Place } from '@/types/place';

/**
 * Şehir kimliklerine göre merkez koordinatları.
 * MapView açıldığında kameranın odaklanacağı noktayı belirler.
 */
export const cityCoordinates: Record<string, CityCoordinates> = {
  '1': { latitude: 41.0082, longitude: 28.9784 },
  '2': { latitude: 39.9334, longitude: 32.8597 },
  '3': { latitude: 38.4192, longitude: 27.1287 },
  '4': { latitude: 36.8969, longitude: 30.7133 },
  '5': { latitude: 40.1885, longitude: 29.0610 },
};

/**
 * Şehir bazlı gezilecek yerler veri seti.
 * Her şehir için popüler 3-4 mekan statik koordinatlarla tanımlanır.
 */
export const cityPlaces: Record<string, Place[]> = {
  '1': [
    {
      id: 'ist-ayasofya',
      name: 'Ayasofya',
      description: 'Bizans ve Osmanlı mimarisinin eşsiz yapısı',
      latitude: 41.0086,
      longitude: 28.9802,
      category: 'tarihi',
    },
    {
      id: 'ist-topkapi',
      name: 'Topkapı Sarayı',
      description: 'Osmanlı padişahlarının ikametgahı ve müzesi',
      latitude: 41.0115,
      longitude: 28.9833,
      category: 'müze',
    },
    {
      id: 'ist-galata',
      name: 'Galata Kulesi',
      description: 'İstanbul\'un panoramik manzara noktası',
      latitude: 41.0256,
      longitude: 28.9744,
      category: 'tarihi',
    },
    {
      id: 'ist-balik',
      name: 'Balık Restoran Eminönü',
      description: 'Boğaz manzaralı taze deniz ürünleri',
      latitude: 41.0172,
      longitude: 28.9720,
      category: 'restoran',
    },
  ],
  '2': [
    {
      id: 'ank-anitkabir',
      name: 'Anıtkabir',
      description: 'Atatürk\'ün anıt mezarı ve müzesi',
      latitude: 39.9251,
      longitude: 32.8369,
      category: 'tarihi',
    },
    {
      id: 'ank-kale',
      name: 'Ankara Kalesi',
      description: 'Şehrin en eski yerleşim bölgesi',
      latitude: 39.9417,
      longitude: 32.8644,
      category: 'tarihi',
    },
    {
      id: 'ank-kocatepe',
      name: 'Kocatepe Camii',
      description: 'Türkiye\'nin en büyük camilerinden biri',
      latitude: 39.9167,
      longitude: 32.8597,
      category: 'tarihi',
    },
    {
      id: 'ank-etno',
      name: 'Etnografya Müzesi',
      description: 'Türk kültürü ve el sanatları koleksiyonu',
      latitude: 39.9334,
      longitude: 32.8597,
      category: 'müze',
    },
  ],
  '3': [
    {
      id: 'izm-saat',
      name: 'Saat Kulesi',
      description: 'Konak Meydanı\'nın simgesi',
      latitude: 38.4192,
      longitude: 27.1287,
      category: 'tarihi',
    },
    {
      id: 'izm-kordon',
      name: 'Kordon Boyu',
      description: 'Ege denizi kıyısında yürüyüş ve kafe rotası',
      latitude: 38.4322,
      longitude: 27.1383,
      category: 'doğa',
    },
    {
      id: 'izm-kemeralti',
      name: 'Kemeraltı Çarşısı',
      description: 'Tarihi çarşı ve yerel lezzetler',
      latitude: 38.4189,
      longitude: 27.1287,
      category: 'restoran',
    },
    {
      id: 'izm-arkeoloji',
      name: 'Arkeoloji Müzesi',
      description: 'Antik dönem eserleri koleksiyonu',
      latitude: 38.4120,
      longitude: 27.1420,
      category: 'müze',
    },
  ],
  '4': [
    {
      id: 'ant-kaleici',
      name: 'Kaleiçi',
      description: 'Tarihi Osmanlı evleri ve dar sokaklar',
      latitude: 36.8841,
      longitude: 30.7056,
      category: 'tarihi',
    },
    {
      id: 'ant-duden',
      name: 'Düden Şelalesi',
      description: 'Denize dökülen muhteşem şelale',
      latitude: 36.8572,
      longitude: 30.7833,
      category: 'doğa',
    },
    {
      id: 'ant-muze',
      name: 'Antalya Müzesi',
      description: 'Akdeniz\'in en zengin arkeoloji müzesi',
      latitude: 36.8848,
      longitude: 30.6667,
      category: 'müze',
    },
    {
      id: 'ant-liman',
      name: 'Marina Restoran',
      description: 'Liman manzaralı Akdeniz mutfağı',
      latitude: 36.8790,
      longitude: 30.7020,
      category: 'restoran',
    },
  ],
  '5': [
    {
      id: 'bur-ulu',
      name: 'Ulu Camii',
      description: 'Erken Osmanlı mimarisinin şaheseri',
      latitude: 40.1840,
      longitude: 29.0611,
      category: 'tarihi',
    },
    {
      id: 'bur-yesil',
      name: 'Yeşil Türbe',
      description: 'Çini süslemeleriyle ünlü tarihi yapı',
      latitude: 40.1844,
      longitude: 29.0711,
      category: 'tarihi',
    },
    {
      id: 'bur-uludag',
      name: 'Uludağ Teleferik',
      description: 'Kış sporları ve doğa manzarası',
      latitude: 40.0994,
      longitude: 29.1517,
      category: 'doğa',
    },
    {
      id: 'bur-iskender',
      name: 'İskender Kebapçısı',
      description: 'Bursa\'nın meşhur iskender lezzeti',
      latitude: 40.1900,
      longitude: 29.0580,
      category: 'restoran',
    },
  ],
};

/**
 * Verilen şehir kimliği için gezilecek yer listesini döndürür.
 * Tanımsız şehirlerde boş dizi döner.
 */
export function getPlacesForCity(cityId: string): Place[] {
  return cityPlaces[cityId] ?? [];
}

/**
 * Verilen şehir kimliği için merkez koordinatları döndürür.
 * Varsayılan olarak İstanbul koordinatları kullanılır.
 */
export function getCityCoordinates(cityId: string): CityCoordinates {
  return cityCoordinates[cityId] ?? cityCoordinates['1'];
}
