import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { RoleBadge } from '@/components/ui/RoleBadge';
import { UserRole } from '@/types';

// ─────────────────────────────────────────────────────────────────────────────
// Cards de estatística (placeholder — populados na Sprint 7)
// ─────────────────────────────────────────────────────────────────────────────

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  color?: string;
}

function StatCard({ title, value, subtitle, color = '#1B4FCC' }: StatCardProps) {
  return (
    <View className="bg-surface rounded-3xl p-5 flex-1 shadow-sm border border-border">
      <View
        className="w-10 h-10 rounded-2xl items-center justify-center mb-3"
        style={{ backgroundColor: `${color}18` }}
      >
        <View className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
      </View>
      <Text className="text-2xl font-bold text-slate-800">{value}</Text>
      <Text className="text-slate-500 text-sm mt-0.5">{title}</Text>
      {subtitle && (
        <Text className="text-slate-400 text-xs mt-1">{subtitle}</Text>
      )}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Tela principal do Admin
// ─────────────────────────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const { userDoc, signOut, isLoading } = useAuth();

  const firstName = userDoc?.displayName?.split(' ')[0] ?? 'Admin';

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView
        contentContainerClassName="px-5 py-6 pb-24"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-slate-500 text-sm">Painel do</Text>
            <Text className="text-2xl font-bold text-slate-800">
              {firstName}
            </Text>
            <View className="mt-1">
              <RoleBadge role={UserRole.ADMIN} size="sm" />
            </View>
          </View>

          <View className="w-14 h-14 bg-violet-100 rounded-2xl items-center justify-center">
            <Text className="text-2xl">👑</Text>
          </View>
        </View>

        {/* Visão geral — Stats */}
        <Text className="text-lg font-bold text-slate-700 mb-3">
          Visão Geral
        </Text>
        <View className="flex-row gap-3 mb-3">
          <StatCard
            title="Coordenadores"
            value="—"
            subtitle="Sprint 2"
            color="#7C3AED"
          />
          <StatCard
            title="Líderes"
            value="—"
            subtitle="Sprint 2"
            color="#1B4FCC"
          />
        </View>
        <View className="flex-row gap-3 mb-6">
          <StatCard
            title="Ativistas"
            value="—"
            subtitle="Sprint 3"
            color="#0891B2"
          />
          <StatCard
            title="Leads"
            value="—"
            subtitle="Sprint 3"
            color="#059669"
          />
        </View>

        {/* Acesso rápido */}
        <Text className="text-lg font-bold text-slate-700 mb-3">
          Acesso Rápido
        </Text>
        <View className="bg-surface rounded-3xl border border-border p-4 gap-3 mb-6">
          <View className="flex-row items-center p-3 bg-violet-50 rounded-2xl">
            <Text className="text-xl mr-3">👥</Text>
            <View>
              <Text className="font-semibold text-slate-700">Gerenciar Coordenadores</Text>
              <Text className="text-xs text-slate-400">Criar, editar e visualizar</Text>
            </View>
          </View>
          <View className="flex-row items-center p-3 bg-blue-50 rounded-2xl">
            <Text className="text-xl mr-3">📊</Text>
            <View>
              <Text className="font-semibold text-slate-700">Relatórios Globais</Text>
              <Text className="text-xs text-slate-400">Disponível na Sprint 7</Text>
            </View>
          </View>
          <View className="flex-row items-center p-3 bg-amber-50 rounded-2xl">
            <Text className="text-xl mr-3">🔍</Text>
            <View>
              <Text className="font-semibold text-slate-700">Fiscalização</Text>
              <Text className="text-xs text-slate-400">Disponível na Sprint 6</Text>
            </View>
          </View>
        </View>

        {/* Logout */}
        <Button
          label="Sair da conta"
          variant="outline"
          onPress={signOut}
          isLoading={isLoading}
          fullWidth
        />
      </ScrollView>
    </SafeAreaView>
  );
}
