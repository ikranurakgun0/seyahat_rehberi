import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppColors } from '@/constants/colors';
import type { Place, PlaceCategory } from '@/types/place';

type Props = {
  place: Place;
  isPlanned: boolean;
  onToggle: () => void;
};

/** Koyu tema için kategori renk ve ikon konfigürasyonu. */
const CATEGORY_CONFIG: Record<
  PlaceCategory,
  { icon: keyof typeof Ionicons.glyphMap; bg: string; color: string; label: string }
> = {
  tarihi: {
    icon: 'business-outline',
    bg: AppColors.categoryTarihiBg,
    color: AppColors.categoryTarihi,
    label: 'Tarihi',
  },
  müze: {
    icon: 'library-outline',
    bg: AppColors.categoryMuzeBg,
    color: AppColors.categoryMuze,
    label: 'Müze',
  },
  restoran: {
    icon: 'restaurant-outline',
    bg: AppColors.categoryRestoranBg,
    color: AppColors.categoryRestoran,
    label: 'Restoran',
  },
  doğa: {
    icon: 'leaf-outline',
    bg: AppColors.categoryDogaBg,
    color: AppColors.categoryDoga,
    label: 'Doğa',
  },
};

/** Kategoriyi renkli bir rozet olarak gösterir. */
function CategoryBadge({ category }: { category: PlaceCategory }) {
  const { bg, color, label } = CATEGORY_CONFIG[category];
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.badgeText, { color }]}>{label}</Text>
    </View>
  );
}

/**
 * Gezilecek yer kartı.
 * Kategori renk kodlaması, renkli rozet ve plana ekleme/kaldırma butonu içerir.
 */
export default function PlaceCard({ place, isPlanned, onToggle }: Props) {
  const { icon, bg, color } = CATEGORY_CONFIG[place.category];

  return (
    <View style={styles.card}>
      {/* Kategoriye göre renklendirilmiş ikon kutusu */}
      <View style={[styles.iconContainer, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>

      {/* Mekan bilgileri */}
      <View style={styles.content}>
        <Text style={styles.name}>{place.name}</Text>
        <Text style={styles.description}>{place.description}</Text>
        <CategoryBadge category={place.category} />
      </View>

      {/* Plana ekle / kaldır butonu */}
      <Pressable
        onPress={onToggle}
        style={({ pressed }) => [
          styles.toggleButton,
          isPlanned && styles.toggleButtonActive,
          pressed && styles.toggleButtonPressed,
        ]}
        accessibilityLabel={isPlanned ? 'Plandan kaldır' : 'Planıma ekle'}>
        <Ionicons
          name={isPlanned ? 'heart' : 'heart-outline'}
          size={22}
          color={isPlanned ? '#FFFFFF' : AppColors.primary}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: AppColors.text,
  },
  description: {
    fontSize: 13,
    color: AppColors.textSecondary,
    lineHeight: 18,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginTop: 2,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  toggleButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: AppColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: AppColors.surfaceHigh,
  },
  toggleButtonActive: {
    backgroundColor: AppColors.primary,
    borderColor: AppColors.primary,
  },
  toggleButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
  },
});
