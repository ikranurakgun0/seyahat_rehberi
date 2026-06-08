import { useCallback, useEffect, useState } from 'react';

import type { City } from '@/data/mockCities';
import { addCity, getCities, removeCity } from '@/services/citiesStorage';

/**
 * Şehir listesini AsyncStorage ile senkronize eden hook.
 * Odak tabanlı yenileme için HomeScreen'de useFocusEffect kullanılır.
 */
export function useCities() {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);

  /** Depodan güncel şehir listesini okur ve state'e yazar. */
  const loadCities = useCallback(async () => {
    setLoading(true);
    const data = await getCities();
    setCities(data);
    setLoading(false);
  }, []);

  // Bileşen ilk yüklendiğinde şehirleri getir
  useEffect(() => {
    void loadCities();
  }, [loadCities]);

  /** Şehri listeye ekler; zaten varsa alreadyExists: true döner. */
  const add = useCallback(async (city: City) => {
    const result = await addCity(city);
    setCities(result.cities);
    return result.alreadyExists;
  }, []);

  /** Şehri listeden siler. */
  const remove = useCallback(async (cityId: string) => {
    const updated = await removeCity(cityId);
    setCities(updated);
  }, []);

  return { cities, loading, add, remove, refresh: loadCities };
}
