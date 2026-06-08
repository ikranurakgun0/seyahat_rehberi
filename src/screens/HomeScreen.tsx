import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { AppColors } from '@/constants/colors';
import type { City } from '@/data/mockCities';
import { useCities } from '@/hooks/useCities';
import type { NativeStackScreenProps } from '@/navigation/stackHelpers';
import type { HomeStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

/** Sıcaklık aralığına göre sol kenar vurgu rengi döndürür. */
function getTempAccent(temp: number): string {
  if (temp < 5) return '#60A5FA';   // soğuk — mavi
  if (temp < 15) return '#34D399';  // serin — yeşil
  if (temp < 25) return '#FBBF24';  // ılıman — sarı
  if (temp < 32) return '#FB923C';  // sıcak — turuncu
  return '#F87171';                 // çok sıcak — kırmızı
}

/** Sıcaklık aralığına göre emoji arka plan rengi döndürür. */
function getTempBackground(temp: number): string {
  if (temp < 5) return '#1E3A5F';
  if (temp < 15) return '#1A3628';
  if (temp < 25) return '#2D2B00';
  if (temp < 32) return '#2D1800';
  return '#2D0808';
}

/** Hava durumu koşuluna göre emoji döndürür; Türkçe ve İngilizce tanır. */
function getWeatherEmoji(condition: string): string {
  const lower = condition.toLowerCase();
  if (lower.includes('güneş') || lower.includes('açık') || lower.includes('clear')) return '☀️';
  if (lower.includes('parçalı') || lower.includes('few clouds')) return '⛅';
  if (lower.includes('bulut') || lower.includes('cloud')) return '☁️';
  if (lower.includes('yağmur') || lower.includes('rain') || lower.includes('drizzle')) return '🌧️';
  if (lower.includes('kar') || lower.includes('snow')) return '❄️';
  if (lower.includes('fırtına') || lower.includes('thunder') || lower.includes('storm')) return '⛈️';
  if (lower.includes('sis') || lower.includes('fog') || lower.includes('mist') || lower.includes('haze')) return '🌫️';
  return '🌤️';
}

/**
 * Tek bir şehir kartını render eder.
 * Sıcaklığa göre renk kodlaması ve hava durumu emojisi içerir.
 */
function CityCard({ city, onPress }: { city: City; onPress: () => void }) {
  const accent = getTempAccent(city.temperature);
  const bg = getTempBackground(city.temperature);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      {/* Sıcaklığa göre renklendirilmiş sol kenar çizgisi */}
      <View style={[styles.cardAccent, { backgroundColor: accent }]} />

      {/* Hava durumu emoji ikonu */}
      <View style={[styles.cardEmojiContainer, { backgroundColor: bg }]}>
        <Text style={styles.weatherEmoji}>{getWeatherEmoji(city.condition)}</Text>
      </View>

      {/* Şehir adı ve ülke/durum bilgisi */}
      <View style={styles.cardContent}>
        <Text style={styles.cityName}>{city.name}</Text>
        <Text style={styles.cityMeta} numberOfLines={1}>
          {city.country} · {city.condition}
        </Text>
      </View>

      {/* Sıcaklık ve gezinme oku */}
      <View style={styles.cardRight}>
        <Text style={[styles.temperature, { color: accent }]}>{city.temperature}°</Text>
        <Ionicons name="chevron-forward" size={16} color={AppColors.textSecondary} />
      </View>
    </Pressable>
  );
}

/**
 * Kayıtlı şehirlerin listelendiği ana ekran.
 * Arama çubuğu, sıcaklık renk kodlaması ve sekme geçişinde otomatik yenileme içerir.
 */
export default function HomeScreen({ navigation }: Props) {
  const { cities, loading, refresh } = useCities();
  const [searchQuery, setSearchQuery] = useState('');

  /**
   * Sekme değişimlerinde (AddCity → HomeTab) listeyi yeniden yükler.
   * Bu, yeni eklenen şehirlerin anında görünmesini sağlar.
   */
  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  /** Arama sorgusuna göre şehir ve ülke adında filtreler. */
  const filteredCities = useMemo(() => {
    if (!searchQuery.trim()) return cities;
    const lower = searchQuery.toLowerCase();
    return cities.filter(
      (city) =>
        city.name.toLowerCase().includes(lower) ||
        city.country.toLowerCase().includes(lower),
    );
  }, [cities, searchQuery]);

  if (loading && cities.length === 0) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={AppColors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Üst başlık alanı */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Seyahat Rehberi</Text>
          <Text style={styles.headerSubtitle}>
            {cities.length} şehir · Detay için şehre tıklayın
          </Text>
        </View>
        <View style={styles.headerIconBox}>
          <Text style={styles.headerIconEmoji}>✈️</Text>
        </View>
      </View>

      {/* Şehir arama çubuğu */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color={AppColors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Şehir veya ülke ara..."
          placeholderTextColor={AppColors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={AppColors.textSecondary} />
          </Pressable>
        )}
      </View>

      {/* Şehir listesi */}
      <FlatList
        data={filteredCities}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshing={loading}
        onRefresh={refresh}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons
              name={searchQuery ? 'search-outline' : 'map-outline'}
              size={52}
              color={AppColors.border}
            />
            <Text style={styles.emptyTitle}>
              {searchQuery ? 'Sonuç bulunamadı' : 'Henüz şehir yok'}
            </Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery
                ? `"${searchQuery}" ile eşleşen şehir bulunamadı`
                : 'Şehir Ekle sekmesinden yeni şehir ekleyebilirsiniz'}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <CityCard
            city={item}
            onPress={() => navigation.navigate('Detail', { city: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: AppColors.text,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: AppColors.textSecondary,
    marginTop: 3,
  },
  headerIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: AppColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  headerIconEmoji: {
    fontSize: 22,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.surface,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: AppColors.text,
    padding: 0,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  cardAccent: {
    width: 4,
    alignSelf: 'stretch',
  },
  cardEmojiContainer: {
    width: 52,
    height: 52,
    margin: 12,
    marginLeft: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weatherEmoji: {
    fontSize: 26,
  },
  cardContent: {
    flex: 1,
    paddingVertical: 16,
  },
  cityName: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.text,
  },
  cityMeta: {
    fontSize: 12,
    color: AppColors.textSecondary,
    marginTop: 3,
    textTransform: 'capitalize',
  },
  cardRight: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 4,
  },
  temperature: {
    fontSize: 22,
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 64,
    paddingHorizontal: 32,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: AppColors.text,
    marginTop: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: AppColors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
