import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { AppColors } from '@/constants/colors';
import AddCityScreen from '@/screens/AddCityScreen';

import HomeStackNavigator from './HomeStackNavigator';
import type { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

/**
 * Uygulamanın kök alt sekme navigasyonu.
 * Koyu tema tab bar ile ana sayfa yığını ve şehir ekleme ekranı arasında geçiş sağlar.
 */
export default function RootNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: AppColors.primary,
        tabBarInactiveTintColor: AppColors.tabInactive,
        tabBarStyle: {
          backgroundColor: AppColors.surface,
          borderTopColor: AppColors.border,
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: 'Ana Sayfa',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="AddCity"
        component={AddCityScreen}
        options={{
          title: 'Şehir Ekle',
          headerShown: true,
          headerStyle: { backgroundColor: AppColors.surface },
          headerTintColor: AppColors.primary,
          headerTitleStyle: { fontWeight: '700', color: AppColors.text },
          headerShadowVisible: false,
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'add-circle' : 'add-circle-outline'} size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
