import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { RoleBadge } from '@/components/ui/RoleBadge';
import { UserRole } from '@/types';

/**
 * Escritório do Ativista — dashboard pessoal do ativista.
 * O ativista é redirecionado diretamente para este escritório ao fazer login.
 * Funcionalidades completas implementadas na Sprint 4.
 */
export default function AtivistaEscritorio() {
  const { userDoc, signOut, isLoading } = useAuth();

  const firstName = userDoc?.displayName?.split(' ')[0] ?? 'Ativista';

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView
        contentContainerClassName="px-5 py-6 pb-24"
        showsVerticalScrollIndicator={false}
      >
        {/* Header / Escritório */}
        <View className="bg-emerald-600 rounded-3xl p-6 mb-6 shadow-md">
          <Text className="text-emerald-100 text-sm mb-1">Meu Escritório</Text>
          <Text className="text-white text-2xl font-bold">{firstName}</Text>
          <View className="mt-2">
            <RoleBadge role={UserRole.ATIVISTA} size="sm" />
          </View>
        </View>

        {/* Stats do escritório */}
        <Text className="text-lg font-bold text-slate-700 mb-3">Meus Números</Text>
        <View className="flex-row gap-3 mb-3">
          <View className="bg-surface rounded-3xl p-5 flex-1 shadow-sm border border-border">
            <Text className="text-2xl font-bold text-slate-800">0</Text>
            <Text className="text-slate-500 text-sm mt-0.5">Cadastros</Text>
            <Text className="text-slate-400 text-xs">Total</Text>
          </View>
          <View className="bg-surface rounded-3xl p-5 flex-1 shadow-sm border border-border">
            <Text className="text-2xl font-bold text-emerald-600">0</Text>
            <Text className="text-slate-500 text-sm mt-0.5">Aprovados</Text>
            <Text className="text-slate-400 text-xs">Sprint 5</Text>
          </View>
        </View>
        <View className="flex-row gap-3 mb-6">
          <View className="bg-surface rounded-3xl p-5 flex-1 shadow-sm border border-border">
            <Text className="text-2xl font-bold text-amber-500">0</Text>
            <Text className="text-slate-500 text-sm mt-0.5">Pendentes</Text>
          </View>
          <View className="bg-surface rounded-3xl p-5 flex-1 shadow-sm border border-border">
            <Text className="text-2xl font-bold text-violet-600">0</Text>
            <Text className="text-slate-500 text-sm mt-0.5">Pontos</Text>
            <Text className="text-slate-400 text-xs">Sprint 9</Text>
          </View>
        </View>

        {/* CTA Principal — Compartilhar */}
        <View className="bg-emerald-50 rounded-3xl p-5 border border-emerald-100 mb-6">
          <Text className="text-emerald-800 font-bold text-base mb-1">
            Compartilhe seu link
          </Text>
          <Text className="text-emerald-600 text-sm mb-4">
            Cada cadastro aprovado vale 10 pontos!
          </Text>
          <Button
            label="Compartilhar no WhatsApp"
            variant="primary"
            fullWidth
            onPress={() => {}}
          />
          <Text className="text-emerald-400 text-xs text-center mt-2">
            Funcionalidade completa na Sprint 4
          </Text>
        </View>

        {/* Hierarquia */}
        {userDoc?.rootPath && (
          <View className="bg-slate-50 rounded-2xl p-4 border border-slate-100 mb-6">
            <Text className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">
              Minha hierarquia
            </Text>
            <Text className="text-slate-600 font-mono text-sm">{userDoc.rootPath}</Text>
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
