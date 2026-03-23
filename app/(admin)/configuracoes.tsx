import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';

export default function ConfiguracoesScreen() {
  const { signOut, isLoading, userDoc } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-1 px-5 py-6">
        <Text className="text-2xl font-bold text-slate-800 mb-6">Configurações</Text>

        <View className="bg-surface rounded-3xl border border-border p-5 mb-4">
          <Text className="text-xs text-slate-400 uppercase tracking-wider mb-3">
            Conta
          </Text>
          <Text className="text-base font-semibold text-slate-800">
            {userDoc?.displayName ?? '—'}
          </Text>
          <Text className="text-sm text-slate-500 mt-1">{userDoc?.email ?? '—'}</Text>
        </View>

        <View className="mt-auto">
          <Button
            label="Sair da conta"
            variant="danger"
            onPress={signOut}
            isLoading={isLoading}
            fullWidth
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
