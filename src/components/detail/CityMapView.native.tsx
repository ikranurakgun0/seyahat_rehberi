import { Ionicons } from '@expo/vector-icons';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppColors } from '@/constants/colors';
import type { CityCoordinates, Place, PlaceCategory } from '@/types/place';

type Props = {
  coordinates: CityCoordinates;
  places: Place[];
  cityName: string;
};

/** Kategori etiketlerini ve renklerini döndürür. */
const CATEGORY_META: Record<PlaceCategory, { label: string; color: string }> = {
  tarihi: { label: 'Tarihi', color: AppColors.categoryTarihi },
  müze: { label: 'Müze', color: AppColors.categoryMuze },
  restoran: { label: 'Restoran', color: AppColors.categoryRestoran },
  doğa: { label: 'Doğa', color: AppColors.categoryDoga },
};

/**
 * Mobil harita bileşeni.
 * Google Maps API anahtarı gerektirmez; Google Maps uygulamasını derin bağlantı ile açar.
 * Gezilecek yerler koordinat bilgisiyle listelenir.
 */
export default function CityMapView({ coordinates, places, cityName }: Props) {
  /** Şehir merkezini Google Maps'te açar. */
  const openCityInMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${coordinates.latitude},${coordinates.longitude}`;
    void Linking.openURL(url);
  };

  /** Belirli bir mekanı Google Maps'te açar. */
  const openPlaceInMaps = (place: Place) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${place.latitude},${place.longitude}&query_place_id=${encodeURIComponent(place.name)}`;
    void Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Gezilecek Yerler Haritası</Text>

      {/* Harita kartı — tıklanınca Google Maps'te şehri açar */}
      <Pressable
        onPress={openCityInMaps}
        style={({ pressed }) => [styles.mapCard, pressed && styles.mapCardPressed]}>

        {/* Dekoratif arka plan ızgarası */}
        <View style={styles.gridContainer} pointerEvents="none">
          {[0, 1, 2, 3].map((i) => (
            <View key={`h${i}`} style={[styles.gridLine, styles.gridLineH, { top: `${25 * (i + 1)}%` as unknown as number }]} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <View key={`v${i}`} style={[styles.gridLine, styles.gridLineV, { left: `${25 * (i + 1)}%` as unknown as number }]} />
          ))}
        </View>

        {/* Merkez içeriği */}
        <View style={styles.mapCardBody}>
          <View style={styles.locationPin}>
            <Ionicons name="location" size={32} color={AppColors.primary} />
          </View>
          <Text style={styles.mapCityName}>{cityName}</Text>
          <Text style={styles.mapCoords}>
            {coordinates.latitude.toFixed(4)}°N · {coordinates.longitude.toFixed(4)}°E
          </Text>
          <View style={styles.openMapsButton}>
            <Ionicons name="navigate-outline" size={14} color={AppColors.primary} />
            <Text style={styles.openMapsText}>Google Maps'te Aç</Text>
          </View>
        </View>
      </Pressable>

      {/* Kategori renk açıklaması */}
      <View style={styles.legendRow}>
        {(Object.entries(CATEGORY_META) as [PlaceCategory, { label: string; color: string }][]).map(
          ([cat, meta]) => (
            <View key={cat} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: meta.color }]} />
              <Text style={styles.legendText}>{meta.label}</Text>
            </View>
          ),
        )}
      </View>

      {/* Mekan listesi — her biri Google Maps ile açılır */}
      <View style={styles.placesList}>
        {places.map((place) => {
          const meta = CATEGORY_META[place.category];
          return (
            <Pressable
              key={place.id}
              onPress={() => openPlaceInMaps(place)}
              style={({ pressed }) => [styles.placeRow, pressed && styles.placeRowPressed]}>
              <View style={[styles.placeDot, { backgroundColor: meta.color }]} />
              <View style={styles.placeInfo}>
                <Text style={styles.placeName}>{place.name}</Text>
                <Text style={styles.placeCategory}>{meta.label}</Text>
              </View>
              <Ionicons name="open-outline" size={14} color={AppColors.textSecondary} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.text,
  },
  mapCard: {
    height: 200,
    borderRadius: 20,
    backgroundColor: AppColors.surface,
    borderWidth: 1,
    borderColor: AppColors.border,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapCardPressed: {
    opacity: 0.85,
  },
  gridContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: AppColors.border,
    opacity: 0.5,
  },
  gridLineH: {
    left: 0,
    right: 0,
    height: 1,
  },
  gridLineV: {
    top: 0,
    bottom: 0,
    width: 1,
  },
  mapCardBody: {
    alignItems: 'center',
    gap: 6,
    zIndex: 1,
  },
  locationPin: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: AppColors.cardGradientStart,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: AppColors.primary,
    marginBottom: 4,
  },
  mapCityName: {
    fontSize: 17,
    fontWeight: '700',
    color: AppColors.text,
  },
  mapCoords: {
    fontSize: 11,
    color: AppColors.textSecondary,
    fontFamily: 'monospace',
  },
  openMapsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: AppColors.cardGradientStart,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: AppColors.primary,
    marginTop: 4,
  },
  openMapsText: {
    fontSize: 12,
    fontWeight: '600',
    color: AppColors.primary,
  },
  legendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 12,
    color: AppColors.textSecondary,
  },
  placesList: {
    gap: 8,
  },
  placeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.surface,
    borderRadius: 12,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  placeRowPressed: {
    opacity: 0.75,
  },
  placeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  placeInfo: {
    flex: 1,
  },
  placeName: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.text,
  },
  placeCategory: {
    fontSize: 11,
    color: AppColors.textSecondary,
    marginTop: 1,
  },
});
