import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CompartilharScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-5xl mb-4">📤</Text>
        <Text className="text-xl font-bold text-slate-700 mb-2">Compartilhar</Text>
        <Text className="text-slate-400 text-center">
          O botão de compartilhamento via WhatsApp e o link de convite serão implementados na Sprint 4.
        </Text>
      </View>
    </SafeAreaView>
  );
}
