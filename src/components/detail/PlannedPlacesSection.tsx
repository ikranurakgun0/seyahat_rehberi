import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { AppColors } from '@/constants/colors';
import type { Place } from '@/types/place';

type Props = {
  plannedPlaces: Place[];
  loading: boolean;
};

/**
 * Kullanıcının planına eklediği mekanları listeleyen bölüm.
 * AsyncStorage'dan yüklenen veriler burada gösterilir.
 */
export default function PlannedPlacesSection({ plannedPlaces, loading }: Props) {
  if (loading) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="bookmark" size={20} color={AppColors.primary} />
        <Text style={styles.title}>Planlanan Yerler</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{plannedPlaces.length}</Text>
        </View>
      </View>

      {plannedPlaces.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="heart-outline" size={32} color={AppColors.textSecondary} />
          <Text style={styles.emptyText}>
            Henüz plana eklenmiş yer yok. Kalp ikonuna basarak ekleyebilirsiniz.
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {plannedPlaces.map((place) => (
            <View key={place.id} style={styles.plannedItem}>
              <Ionicons name="checkmark-circle" size={20} color={AppColors.success} />
              <View style={styles.plannedContent}>
                <Text style={styles.plannedName}>{place.name}</Text>
                <Text style={styles.plannedCategory}>{place.category}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.surface,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.text,
  },
  badge: {
    backgroundColor: AppColors.surfaceHigh,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: AppColors.primary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 10,
  },
  emptyText: {
    fontSize: 14,
    color: AppColors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 12,
  },
  list: {
    gap: 10,
  },
  plannedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.surfaceHigh,
    borderRadius: 12,
    padding: 12,
    gap: 10,
  },
  plannedContent: {
    flex: 1,
  },
  plannedName: {
    fontSize: 15,
    fontWeight: '600',
    color: AppColors.text,
  },
  plannedCategory: {
    fontSize: 12,
    color: AppColors.textSecondary,
    marginTop: 2,
    textTransform: 'capitalize',
  },
});
