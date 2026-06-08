import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { AppColors } from '@/constants/colors';
import { getWeatherIconUrl } from '@/services/weatherApi';
import type { WeatherData } from '@/types/weather';

type Props = {
  cityName: string;
  country: string;
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
};

/**
 * Hava durumu detay satırını gösteren yardımcı bileşen.
 */
function WeatherDetailRow({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIconContainer}>
        <Ionicons name={icon} size={20} color={AppColors.primary} />
      </View>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

/**
 * OpenWeatherMap verisini üst bölümde şık kart olarak gösteren bileşen.
 * Yükleme ve hata durumlarını kullanıcı dostu şekilde yönetir.
 */
export default function WeatherCard({
  cityName,
  country,
  weather,
  loading,
  error,
}: Props) {
  if (loading) {
    return (
      <View style={[styles.heroCard, styles.centered]}>
        <ActivityIndicator size="large" color="#FFFFFF" />
        <Text style={styles.loadingText}>Hava durumu yükleniyor...</Text>
      </View>
    );
  }

  if (!weather) {
    return (
      <View style={[styles.heroCard, styles.centered]}>
        <Ionicons name="cloud-offline-outline" size={48} color="#FFFFFF" />
        <Text style={styles.errorText}>{error ?? 'Veri alınamadı'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.heroCard}>
      <View style={styles.locationBadge}>
        <Ionicons name="location-sharp" size={16} color={AppColors.primary} />
        <Text style={styles.locationText}>
          {cityName}, {country}
        </Text>
      </View>

      <View style={styles.weatherMain}>
        <Image
          source={{ uri: getWeatherIconUrl(weather.icon) }}
          style={styles.weatherIcon}
          contentFit="contain"
        />
        <View>
          <Text style={styles.heroTemperature}>{weather.temperature}°</Text>
          <Text style={styles.heroCondition}>
            {weather.description.charAt(0).toUpperCase() + weather.description.slice(1)}
          </Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <WeatherDetailRow
          icon="water-outline"
          label="Nem"
          value={`%${weather.humidity}`}
        />
        <WeatherDetailRow
          icon="speedometer-outline"
          label="Rüzgar"
          value={`${weather.windSpeed} km/s`}
        />
        <WeatherDetailRow
          icon="thermometer-outline"
          label="Hissedilen"
          value={`${weather.feelsLike}°`}
        />
        <WeatherDetailRow
          icon="eye-outline"
          label="Görüş"
          value={`${weather.visibility} km`}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: AppColors.primary,
    borderRadius: 24,
    padding: 24,
    shadowColor: AppColors.primaryDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 180,
    gap: 12,
  },
  loadingText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    marginTop: 8,
  },
  errorText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  locationText: {
    color: AppColors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  weatherMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    gap: 8,
  },
  weatherIcon: {
    width: 88,
    height: 88,
  },
  heroTemperature: {
    fontSize: 56,
    fontWeight: '200',
    color: '#FFFFFF',
    letterSpacing: -2,
  },
  heroCondition: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.92)',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  statsRow: {
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 12,
    gap: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  detailIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailLabel: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
