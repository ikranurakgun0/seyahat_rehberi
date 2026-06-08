import type { City } from '@/data/mockCities';

/**
 * Ana sayfa yığını (stack) için ekran parametre tipleri.
 * Detay ekranına şehir bilgisi aktarılırken tip güvenliği sağlar.
 */
export type HomeStackParamList = {
  Home: undefined;
  Detail: { city: City };
};

/**
 * Alt sekme navigasyonu için ekran parametre tipleri.
 */
export type RootTabParamList = {
  HomeTab: undefined;
  AddCity: undefined;
};
