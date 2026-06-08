import AsyncStorage from '@react-native-async-storage/async-storage';

import { mockCities, type City } from '@/data/mockCities';

const STORAGE_KEY = '@seyahat_rehberi/cities';

/** AsyncStorage'dan şehir listesini okur; ilk açılışta varsayılan şehirleri döner. */
async function readCities(): Promise<City[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return mockCities;
    const parsed = JSON.parse(raw) as City[];
    return parsed.length > 0 ? parsed : mockCities;
  } catch {
    return mockCities;
  }
}

/** Şehir listesini AsyncStorage'a yazar. */
async function writeCities(cities: City[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
}

/** Kayıtlı şehirleri getirir. */
export async function getCities(): Promise<City[]> {
  return readCities();
}

/**
 * Yeni şehir ekler.
 * Aynı isimde şehir varsa listeye eklemez; alreadyExists: true döner.
 */
export async function addCity(city: City): Promise<{ cities: City[]; alreadyExists: boolean }> {
  const current = await readCities();
  const alreadyExists = current.some(
    (c) => c.name.toLowerCase() === city.name.toLowerCase(),
  );
  if (alreadyExists) return { cities: current, alreadyExists: true };
  const updated = [...current, city];
  await writeCities(updated);
  return { cities: updated, alreadyExists: false };
}

/** Kimliğe göre şehri siler; güncel listeyi döndürür. */
export async function removeCity(cityId: string): Promise<City[]> {
  const current = await readCities();
  const updated = current.filter((c) => c.id !== cityId);
  await writeCities(updated);
  return updated;
}
