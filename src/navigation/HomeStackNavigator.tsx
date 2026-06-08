import { createNativeStackNavigator } from '@/navigation/stackHelpers';

import { AppColors } from '@/constants/colors';
import DetailScreen from '@/screens/DetailScreen';
import HomeScreen from '@/screens/HomeScreen';

import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

/**
 * Ana Sayfa sekmesi içindeki yığın navigasyonu.
 * Şehir listesinden detay ekranına geçişi yönetir; koyu tema başlık stilini uygular.
 */
export default function HomeStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: AppColors.surface },
        headerTintColor: AppColors.primary,
        headerTitleStyle: { fontWeight: '700', color: AppColors.text },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: AppColors.background },
      }}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Seyahat Rehberi' }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={({ route }) => ({ title: route.params.city.name })}
      />
    </Stack.Navigator>
  );
}
