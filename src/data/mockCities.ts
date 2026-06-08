/**
 * Şehir verisi için tip tanımı.
 * Her kayıt listede ve detay ekranında kullanılır.
 */
export type City = {
  id: string;
  name: string;
  country: string;
  temperature: number;
  condition: string;
  humidity: number;
  wind: number;
};

/**
 * Ana sayfada gösterilecek örnek şehir listesi.
 * Gerçek API entegrasyonu öncesinde test verisi olarak kullanılır.
 */
export const mockCities: City[] = [
  {
    id: '1',
    name: 'İstanbul',
    country: 'Türkiye',
    temperature: 22,
    condition: 'Parçalı Bulutlu',
    humidity: 65,
    wind: 12,
  },
  {
    id: '2',
    name: 'Ankara',
    country: 'Türkiye',
    temperature: 18,
    condition: 'Güneşli',
    humidity: 42,
    wind: 8,
  },
  {
    id: '3',
    name: 'İzmir',
    country: 'Türkiye',
    temperature: 25,
    condition: 'Açık',
    humidity: 55,
    wind: 15,
  },
  {
    id: '4',
    name: 'Antalya',
    country: 'Türkiye',
    temperature: 28,
    condition: 'Güneşli',
    humidity: 48,
    wind: 10,
  },
  {
    id: '5',
    name: 'Bursa',
    country: 'Türkiye',
    temperature: 20,
    condition: 'Yağmurlu',
    humidity: 78,
    wind: 18,
  },
];
