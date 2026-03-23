import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * Tela de gestão de Coordenadores — implementada na Sprint 2.
 */
export default function CoordenaoresScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-5xl mb-4">🚧</Text>
        <Text className="text-xl font-bold text-slate-700 mb-2">Em construção</Text>
        <Text className="text-slate-400 text-center">
          A gestão de Coordenadores será implementada na Sprint 2.
        </Text>
      </View>
    </SafeAreaView>
  );
}
