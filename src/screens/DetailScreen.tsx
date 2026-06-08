import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@/navigation/stackHelpers';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import CityMapView from '@/components/detail/CityMapView';
import PlaceCard from '@/components/detail/PlaceCard';
import PlannedPlacesSection from '@/components/detail/PlannedPlacesSection';
import WeatherCard from '@/components/detail/WeatherCard';
import { AppColors } from '@/constants/colors';
import { getCityCoordinates, getPlacesForCity } from '@/data/cityPlaces';
import { usePlannedPlaces } from '@/hooks/usePlannedPlaces';
import { useWeather } from '@/hooks/useWeather';
import type { HomeStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Detail'>;

/**
 * Seçilen şehrin detay ekranı.
 * Hava durumu API'si, harita, gezilecek yerler ve planlanan mekanları bir arada sunar.
 */
export default function DetailScreen({ route }: Props) {
  const { city } = route.params;
  const places = getPlacesForCity(city.id);
  const coordinates = getCityCoordinates(city.id);

  const { weather, loading: weatherLoading, error: weatherError } = useWeather(city);
  const {
    plannedPlaces,
    plannedIds,
    loading: plannedLoading,
    togglePlace,
  } = usePlannedPlaces(city.id);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <WeatherCard
        cityName={city.name}
        country={city.country}
        weather={weather}
        loading={weatherLoading}
        error={weatherError}
      />

      <CityMapView
        coordinates={coordinates}
        places={places}
        cityName={city.name}
      />

      <View style={styles.placesSection}>
        <Text style={styles.sectionTitle}>Keşfedilecek Yerler</Text>
        {places.length === 0 ? (
          <View style={styles.emptyPlaces}>
            <Ionicons name="map-outline" size={36} color={AppColors.border} />
            <Text style={styles.emptyPlacesText}>
              Bu şehir için henüz mekan verisi eklenmemiştir.
            </Text>
          </View>
        ) : (
          <View style={styles.placesList}>
            {places.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                isPlanned={plannedIds.has(place.id)}
                onToggle={() => togglePlace(place)}
              />
            ))}
          </View>
        )}
      </View>

      <PlannedPlacesSection
        plannedPlaces={plannedPlaces}
        loading={plannedLoading}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
    gap: 20,
  },
  placesSection: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.text,
  },
  placesList: {
    gap: 12,
  },
  emptyPlaces: {
    alignItems: 'center',
    paddingVertical: 24,
    gap: 8,
    backgroundColor: AppColors.surface,
    borderRadius: 16,
  },
  emptyPlacesText: {
    fontSize: 13,
    color: AppColors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
});
