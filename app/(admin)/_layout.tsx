import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { UserRole } from '@/types';
import { RoleGuard } from '@/components/layout/RoleGuard';

export default function AdminLayout() {
  return (
    <RoleGuard allowedRoles={[UserRole.ADMIN]}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#7C3AED',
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
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>🏠</Text>
            ),
          }}
        />
        <Tabs.Screen
          name="coordenadores"
          options={{
            title: 'Coordenadores',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>👥</Text>
            ),
          }}
        />
        <Tabs.Screen
          name="relatorios"
          options={{
            title: 'Relatórios',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>📊</Text>
            ),
          }}
        />
        <Tabs.Screen
          name="configuracoes"
          options={{
            title: 'Config',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 20, color }}>⚙️</Text>
            ),
          }}
        />
      </Tabs>
    </RoleGuard>
  );
}
