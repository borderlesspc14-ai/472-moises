import React from 'react';
import { View, Text } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotFound() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-8xl mb-4">404</Text>
        <Text className="text-2xl font-bold text-slate-800 mb-2">
          Página não encontrada
        </Text>
        <Text className="text-slate-500 text-center mb-8">
          Esta rota não existe no aplicativo.
        </Text>
        <Link href="/" className="text-primary-700 font-semibold text-base underline">
          Voltar ao início
        </Link>
      </View>
    </SafeAreaView>
  );
}
