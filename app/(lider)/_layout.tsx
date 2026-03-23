import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { UserRole } from '@/types';
import { RoleGuard } from '@/components/layout/RoleGuard';

export default function LiderLayout() {
  return (
    <RoleGuard allowedRoles={[UserRole.LIDER, UserRole.COORD, UserRole.ADMIN]}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#0891B2',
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
            title: 'Painel',
            tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏠</Text>,
          }}
        />
        <Tabs.Screen
          name="ativistas"
          options={{
            title: 'Ativistas',
            tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>👤</Text>,
          }}
        />
        <Tabs.Screen
          name="convite"
          options={{
            title: 'Convite',
            tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🔗</Text>,
          }}
        />
      </Tabs>
    </RoleGuard>
  );
}
