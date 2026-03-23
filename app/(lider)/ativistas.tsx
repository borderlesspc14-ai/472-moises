import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AtivistasScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-5xl mb-4">🚧</Text>
        <Text className="text-xl font-bold text-slate-700 mb-2">Em construção</Text>
        <Text className="text-slate-400 text-center">
          A gestão de Ativistas e geração do link de convite serão implementadas na Sprint 3.
        </Text>
      </View>
    </SafeAreaView>
  );
}
