import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { AppColors } from '@/constants/colors';
import type { CityCoordinates, Place } from '@/types/place';

type Props = {
  coordinates: CityCoordinates;
  places: Place[];
  cityName: string;
};

/**
 * Web platformu için harita yer tutucu bileşeni.
 * react-native-maps web'de desteklenmediği için statik liste gösterilir.
 */
export default function CityMapView({ cityName, places }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Gezilecek Yerler Haritası</Text>
      <View style={styles.webFallback}>
        <Ionicons name="map-outline" size={40} color={AppColors.primary} />
        <Text style={styles.webFallbackTitle}>{cityName} Haritası</Text>
        <Text style={styles.webFallbackText}>
          Harita görünümü mobil cihazlarda kullanılabilir.
        </Text>
        <View style={styles.webPlaceList}>
          {places.map((place) => (
            <Text key={place.id} style={styles.webPlaceItem}>
              📍 {place.name}
            </Text>
          ))}
        </View>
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
  webFallback: {
    backgroundColor: AppColors.surface,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: AppColors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    gap: 8,
  },
  webFallbackTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: AppColors.text,
  },
  webFallbackText: {
    fontSize: 13,
    color: AppColors.textSecondary,
    textAlign: 'center',
  },
  webPlaceList: {
    marginTop: 8,
    alignSelf: 'stretch',
    gap: 6,
  },
  webPlaceItem: {
    fontSize: 14,
    color: AppColors.text,
    paddingVertical: 4,
  },
});
