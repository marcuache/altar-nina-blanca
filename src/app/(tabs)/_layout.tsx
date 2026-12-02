import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AdBanner } from '../../components/AdBanner';
import { T } from '../../i18n/translations';

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#0B0910',
        paddingBottom: insets.bottom,
      }}
    >
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#120F18',
            borderTopColor: '#252030',
            height: 60,
            paddingBottom: 6,
            paddingTop: 6,
          },
          tabBarActiveTintColor: '#D4AF37',
          tabBarInactiveTintColor: '#7E768E',
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '700',
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: T.tabs.altar,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="sparkles" size={size} color={color as string} />
            ),
          }}
        />
        <Tabs.Screen
          name="veladora"
          options={{
            title: T.tabs.candle,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="flame" size={size} color={color as string} />
            ),
          }}
        />
        <Tabs.Screen
          name="oraciones"
          options={{
            title: T.tabs.prayers,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="book" size={size} color={color as string} />
            ),
          }}
        />
        <Tabs.Screen
          name="suerte"
          options={{
            title: T.tabs.luck,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="compass" size={size} color={color as string} />
            ),
          }}
        />
        <Tabs.Screen
          name="fondos"
          options={{
            title: T.tabs.wallpapers,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="images" size={size} color={color as string} />
            ),
          }}
        />
      </Tabs>
      <AdBanner />
    </View>
  );
}
