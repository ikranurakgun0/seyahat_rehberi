import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Place } from '@/types/place';

const STORAGE_KEY = '@seyahat_rehberi/planned_places';

/**
 * AsyncStorage'daki ilişkisel veri yapısı.
 * Her şehir kimliği, o şehre ait planlanan mekan listesine eşlenir.
 */
type PlannedPlacesStore = Record<string, Place[]>;

/**
 * Tüm planlanan yerleri depodan okur ve nesne olarak döndürür.
 */
async function readStore(): Promise<PlannedPlacesStore> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    return JSON.parse(raw) as PlannedPlacesStore;
  } catch {
    return {};
  }
}

/**
 * Güncellenmiş planlanan yerler nesnesini depoya yazar.
 */
async function writeStore(store: PlannedPlacesStore): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

/**
 * Belirli bir şehre ait planlanan mekan listesini getirir.
 */
export async function getPlannedPlacesForCity(cityId: string): Promise<Place[]> {
  const store = await readStore();
  return store[cityId] ?? [];
}

/**
 * Mekanın şehrin plan listesinde olup olmadığını kontrol eder.
 */
export async function isPlacePlanned(cityId: string, placeId: string): Promise<boolean> {
  const planned = await getPlannedPlacesForCity(cityId);
  return planned.some((place) => place.id === placeId);
}

/**
 * Mekanı şehrin plan listesine ekler veya listeden kaldırır.
 * Dönüş değeri: işlem sonrası mekanın planlı olup olmadığı.
 */
export async function togglePlannedPlace(
  cityId: string,
  place: Place,
): Promise<boolean> {
  const store = await readStore();
  const cityPlaces = store[cityId] ?? [];
  const alreadyPlanned = cityPlaces.some((item) => item.id === place.id);

  if (alreadyPlanned) {
    store[cityId] = cityPlaces.filter((item) => item.id !== place.id);
  } else {
    store[cityId] = [...cityPlaces, place];
  }

  await writeStore(store);
  return !alreadyPlanned;
}
