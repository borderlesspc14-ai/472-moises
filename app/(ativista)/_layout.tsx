import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { UserRole } from '@/types';
import { RoleGuard } from '@/components/layout/RoleGuard';

export default function AtivistaLayout() {
  return (
    <RoleGuard allowedRoles={[UserRole.ATIVISTA, UserRole.LIDER, UserRole.COORD, UserRole.ADMIN]}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#059669',
          tabBarInactiveTintColor: '#94A3B8',
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#E2E8F0',
            height: 64,
            paddingBottom: 8,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Escritório',
            tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏢</Text>,
          }}
        />
        <Tabs.Screen
          name="indicados"
          options={{
            title: 'Indicados',
            tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📋</Text>,
          }}
        />
        <Tabs.Screen
          name="compartilhar"
          options={{
            title: 'Compartilhar',
            tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📤</Text>,
          }}
        />
      </Tabs>
    </RoleGuard>
  );
}
