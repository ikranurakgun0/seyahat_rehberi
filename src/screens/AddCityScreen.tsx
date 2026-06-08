import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { AppColors } from '@/constants/colors';
import type { City } from '@/data/mockCities';
import type { RootTabParamList } from '@/navigation/types';
import { addCity } from '@/services/citiesStorage';
import { searchCityWeather } from '@/services/weatherApi';

type Props = BottomTabScreenProps<RootTabParamList, 'AddCity'>;

/** Arama ekranının olası durumları. */
type SearchState = 'idle' | 'loading' | 'found' | 'not_found' | 'no_api_key' | 'added' | 'exists';

/**
 * Yeni şehir ekleme ekranı.
 * OpenWeatherMap API ile şehir araması yapar ve AsyncStorage'a kaydeder.
 * API anahtarı yoksa manuel ekleme moduna geçer.
 */
export default function AddCityScreen({ navigation }: Props) {
  const [cityName, setCityName] = useState('');
  const [searchState, setSearchState] = useState<SearchState>('idle');
  const [foundCity, setFoundCity] = useState<City | null>(null);

  /** Girilen şehir adını OpenWeatherMap API ile arar. */
  const handleSearch = async () => {
    const trimmed = cityName.trim();
    if (!trimmed) return;

    setSearchState('loading');
    setFoundCity(null);

    const result = await searchCityWeather(trimmed);

    if (!result.success) {
      setSearchState(result.error === 'no_api_key' ? 'no_api_key' : 'not_found');
      return;
    }

    setFoundCity(result.city);
    setSearchState('found');
  };

  /** Bulunan şehri AsyncStorage'a ekler ve HomeTab'a yönlendirir. */
  const handleAdd = async () => {
    if (!foundCity) return;
    const { alreadyExists } = await addCity(foundCity);
    if (alreadyExists) {
      setSearchState('exists');
    } else {
      setSearchState('added');
      setTimeout(() => {
        navigation.navigate('HomeTab');
        handleReset();
      }, 1200);
    }
  };

  /**
   * API anahtarı yokken şehri yalnızca adıyla ekler.
   * Hava durumu için varsayılan değerler kullanılır; sonradan gerçek API key ile güncellenir.
   */
  const handleManualAdd = async () => {
    const trimmed = cityName.trim();
    if (!trimmed) return;

    const manualCity: City = {
      id: `user-${Date.now()}`,
      name: trimmed,
      country: '—',
      temperature: 20,
      condition: 'bilinmiyor',
      humidity: 50,
      wind: 10,
    };

    const { alreadyExists } = await addCity(manualCity);
    if (alreadyExists) {
      setSearchState('exists');
    } else {
      setSearchState('added');
      setTimeout(() => {
        navigation.navigate('HomeTab');
        handleReset();
      }, 1200);
    }
  };

  /** Formu ve arama sonucunu sıfırlar. */
  const handleReset = () => {
    setCityName('');
    setFoundCity(null);
    setSearchState('idle');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>

        {/* Sayfa başlığı ve ikon */}
        <View style={styles.titleSection}>
          <View style={styles.iconBox}>
            <Text style={styles.iconEmoji}>🌍</Text>
          </View>
          <Text style={styles.title}>Yeni Şehir Ekle</Text>
          <Text style={styles.subtitle}>
            Gitmek istediğiniz şehri arayın ve takip listenize ekleyin
          </Text>
        </View>

        {/* Arama giriş alanı ve buton */}
        <View style={styles.inputRow}>
          <View style={styles.inputContainer}>
            <Ionicons name="search-outline" size={20} color={AppColors.textSecondary} />
            <TextInput
              style={styles.input}
              placeholder="Örn: Paris, Tokyo, New York..."
              placeholderTextColor={AppColors.textSecondary}
              value={cityName}
              onChangeText={(text) => {
                setCityName(text);
                if (searchState !== 'idle' && searchState !== 'loading') {
                  setSearchState('idle');
                }
              }}
              autoCapitalize="words"
              returnKeyType="search"
              onSubmitEditing={handleSearch}
              editable={searchState !== 'loading'}
            />
            {cityName.length > 0 && searchState !== 'loading' && (
              <Pressable onPress={handleReset} hitSlop={8}>
                <Ionicons name="close-circle" size={18} color={AppColors.textSecondary} />
              </Pressable>
            )}
          </View>

          <Pressable
            onPress={handleSearch}
            disabled={!cityName.trim() || searchState === 'loading'}
            style={({ pressed }) => [
              styles.searchButton,
              pressed && styles.searchButtonPressed,
              (!cityName.trim() || searchState === 'loading') && styles.searchButtonDisabled,
            ]}>
            {searchState === 'loading' ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
            )}
          </Pressable>
        </View>

        {/* Şehir bulundu — önizleme kartı */}
        {searchState === 'found' && foundCity && (
          <View style={styles.previewCard}>
            <View style={styles.previewHeader}>
              <Ionicons name="checkmark-circle" size={20} color={AppColors.success} />
              <Text style={styles.previewFoundLabel}>Şehir bulundu!</Text>
            </View>
            <View style={styles.previewBody}>
              <View>
                <Text style={styles.previewCityName}>{foundCity.name}</Text>
                <Text style={styles.previewCountry}>{foundCity.country}</Text>
              </View>
              <View style={styles.previewWeather}>
                <Text style={styles.previewTemp}>{foundCity.temperature}°C</Text>
                <Text style={styles.previewCondition} numberOfLines={1}>
                  {foundCity.condition}
                </Text>
              </View>
            </View>
            <Pressable
              onPress={handleAdd}
              style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}>
              <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
              <Text style={styles.addButtonText}>Listeye Ekle</Text>
            </Pressable>
          </View>
        )}

        {/* Eklendi */}
        {searchState === 'added' && (
          <View style={[styles.statusCard, { backgroundColor: AppColors.successBg, borderColor: AppColors.success }]}>
            <Ionicons name="checkmark-circle" size={24} color={AppColors.success} />
            <Text style={styles.statusText}>
              Şehir başarıyla eklendi! Ana sayfaya yönlendiriliyorsunuz...
            </Text>
          </View>
        )}

        {/* Zaten mevcut */}
        {searchState === 'exists' && (
          <View style={[styles.statusCard, { backgroundColor: AppColors.warningBg, borderColor: AppColors.warning }]}>
            <Ionicons name="alert-circle-outline" size={24} color={AppColors.warning} />
            <Text style={styles.statusText}>Bu şehir zaten listenizde mevcut.</Text>
          </View>
        )}

        {/* Şehir bulunamadı */}
        {searchState === 'not_found' && (
          <View style={[styles.statusCard, { backgroundColor: AppColors.errorBg, borderColor: AppColors.danger }]}>
            <Ionicons name="close-circle-outline" size={24} color={AppColors.danger} />
            <Text style={styles.statusText}>
              Şehir bulunamadı. Şehir adını kontrol ederek tekrar deneyin.
            </Text>
          </View>
        )}

        {/* API anahtarı yok — manuel ekleme seçeneği */}
        {searchState === 'no_api_key' && (
          <View style={styles.noKeySection}>
            <View style={[styles.statusCard, { backgroundColor: AppColors.surface, borderColor: AppColors.primary }]}>
              <Ionicons name="information-circle-outline" size={24} color={AppColors.primary} />
              <Text style={styles.statusText}>
                Canlı arama için API anahtarı gereklidir.{'\n'}
                .env dosyasına{' '}
                <Text style={styles.codeText}>EXPO_PUBLIC_OPENWEATHER_API_KEY</Text>
                {' '}ekleyin.
              </Text>
            </View>
            <Pressable
              onPress={handleManualAdd}
              style={({ pressed }) => [styles.addButton, styles.addButtonSecondary, pressed && styles.addButtonPressed]}>
              <Ionicons name="add-circle-outline" size={20} color={AppColors.primary} />
              <Text style={[styles.addButtonText, { color: AppColors.primary }]}>Manuel Ekle</Text>
            </Pressable>
          </View>
        )}

        {/* Boştayken ipucu */}
        {searchState === 'idle' && (
          <View style={styles.tipCard}>
            <Ionicons name="bulb-outline" size={18} color={AppColors.primary} />
            <Text style={styles.tipText}>
              Şehir adını İngilizce veya Türkçe yazabilirsiniz.
              Hava durumu verileri OpenWeatherMap üzerinden anlık olarak getirilir.
            </Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  titleSection: {
    alignItems: 'center',
    paddingVertical: 8,
    gap: 10,
  },
  iconBox: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: AppColors.surface,
    borderWidth: 1,
    borderColor: AppColors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  iconEmoji: {
    fontSize: 36,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: AppColors.text,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: AppColors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 16,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.surface,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: AppColors.border,
    paddingHorizontal: 14,
    gap: 8,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 15,
    color: AppColors.text,
  },
  searchButton: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: AppColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchButtonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  searchButtonDisabled: {
    opacity: 0.4,
  },
  previewCard: {
    backgroundColor: AppColors.surface,
    borderRadius: 18,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  previewFoundLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: AppColors.success,
  },
  previewBody: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  previewCityName: {
    fontSize: 20,
    fontWeight: '800',
    color: AppColors.text,
  },
  previewCountry: {
    fontSize: 13,
    color: AppColors.textSecondary,
    marginTop: 2,
  },
  previewWeather: {
    alignItems: 'flex-end',
  },
  previewTemp: {
    fontSize: 28,
    fontWeight: '700',
    color: AppColors.primary,
  },
  previewCondition: {
    fontSize: 12,
    color: AppColors.textSecondary,
    marginTop: 2,
    textTransform: 'capitalize',
    maxWidth: 120,
    textAlign: 'right',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: AppColors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    gap: 8,
  },
  addButtonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: AppColors.primary,
  },
  addButtonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 14,
    padding: 14,
    gap: 10,
    borderWidth: 1,
  },
  statusText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: AppColors.text,
  },
  codeText: {
    fontFamily: Platform.OS === 'ios' ? 'Courier New' : 'monospace',
    fontSize: 12,
    color: AppColors.primary,
  },
  noKeySection: {
    gap: 12,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: AppColors.surface,
    borderRadius: 14,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: AppColors.textSecondary,
    lineHeight: 20,
  },
});
