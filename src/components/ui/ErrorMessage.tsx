import React from 'react';
import { Pressable, Text, View } from 'react-native';

interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
}

export function ErrorMessage({ message, onDismiss }: ErrorMessageProps) {
  return (
    <View className="bg-red-50 border border-red-200 rounded-2xl px-4 py-3 flex-row items-center justify-between mb-4">
      <Text className="text-red-600 text-sm flex-1 mr-2">{message}</Text>
      {onDismiss && (
        <Pressable onPress={onDismiss} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text className="text-red-400 text-lg font-bold">✕</Text>
        </Pressable>
      )}
    </View>
  );
}
