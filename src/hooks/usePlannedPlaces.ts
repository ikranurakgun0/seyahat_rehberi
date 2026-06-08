import { useCallback, useEffect, useState } from 'react';

import {
  getPlannedPlacesForCity,
  togglePlannedPlace,
} from '@/services/plannedPlacesStorage';
import type { Place } from '@/types/place';

/**
 * Şehir bazlı planlanan mekanları AsyncStorage ile senkronize eden hook.
 * Ekleme/kaldırma işlemlerinden sonra yerel state'i günceller.
 */
export function usePlannedPlaces(cityId: string) {
  const [plannedPlaces, setPlannedPlaces] = useState<Place[]>([]);
  const [plannedIds, setPlannedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  /**
   * Depodan şehre ait planlanan mekanları okur ve state'e yazar.
   */
  const loadPlannedPlaces = useCallback(async () => {
    setLoading(true);
    const places = await getPlannedPlacesForCity(cityId);
    setPlannedPlaces(places);
    setPlannedIds(new Set(places.map((place) => place.id)));
    setLoading(false);
  }, [cityId]);

  useEffect(() => {
    loadPlannedPlaces();
  }, [loadPlannedPlaces]);

  /**
   * Mekanı plana ekler veya plandan çıkarır; güncel planlı ID kümesini döndürür.
   */
  const togglePlace = useCallback(
    async (place: Place) => {
      const isNowPlanned = await togglePlannedPlace(cityId, place);
      setPlannedIds((prev) => {
        const next = new Set(prev);
        if (isNowPlanned) {
          next.add(place.id);
        } else {
          next.delete(place.id);
        }
        return next;
      });
      await loadPlannedPlaces();
      return isNowPlanned;
    },
    [cityId, loadPlannedPlaces],
  );

  return {
    plannedPlaces,
    plannedIds,
    loading,
    togglePlace,
    refresh: loadPlannedPlaces,
  };
}
