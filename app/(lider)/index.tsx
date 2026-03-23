import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { RoleBadge } from '@/components/ui/RoleBadge';
import { UserRole } from '@/types';

export default function LiderDashboard() {
  const { userDoc, signOut, isLoading } = useAuth();

  const firstName = userDoc?.displayName?.split(' ')[0] ?? 'Líder';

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
            <Text className="text-2xl font-bold text-slate-800">{firstName}</Text>
            <View className="mt-1">
              <RoleBadge role={UserRole.LIDER} size="sm" />
            </View>
          </View>
          <View className="w-14 h-14 bg-cyan-100 rounded-2xl items-center justify-center">
            <Text className="text-2xl">⭐</Text>
          </View>
        </View>

        {/* Stats */}
        <Text className="text-lg font-bold text-slate-700 mb-3">Meus Ativistas</Text>
        <View className="flex-row gap-3 mb-6">
          <View className="bg-surface rounded-3xl p-5 flex-1 shadow-sm border border-border">
            <Text className="text-2xl font-bold text-slate-800">—</Text>
            <Text className="text-slate-500 text-sm mt-0.5">Ativistas</Text>
            <Text className="text-slate-400 text-xs">Máx: 7</Text>
          </View>
          <View className="bg-surface rounded-3xl p-5 flex-1 shadow-sm border border-border">
            <Text className="text-2xl font-bold text-slate-800">—</Text>
            <Text className="text-slate-500 text-sm mt-0.5">Leads</Text>
            <Text className="text-slate-400 text-xs">Sprint 3</Text>
          </View>
        </View>

        {/* Info do rootPath */}
        {userDoc?.rootPath && (
          <View className="bg-cyan-50 rounded-2xl p-4 border border-cyan-100 mb-6">
            <Text className="text-xs text-cyan-600 font-semibold uppercase tracking-wider mb-1">
              Hierarquia
            </Text>
            <Text className="text-cyan-800 font-mono text-sm">{userDoc.rootPath}</Text>
          </View>
        )}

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
