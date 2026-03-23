import React from 'react';
import { Text, View } from 'react-native';
import { UserRole } from '@/types';
import { ROLE_LABELS } from '@/constants/roles';

interface RoleBadgeProps {
  role: UserRole;
  size?: 'sm' | 'md';
}

const roleColorMap: Record<UserRole, { bg: string; text: string }> = {
  [UserRole.ADMIN]:    { bg: 'bg-violet-100', text: 'text-violet-700' },
  [UserRole.COORD]:    { bg: 'bg-blue-100',   text: 'text-blue-700'   },
  [UserRole.LIDER]:    { bg: 'bg-cyan-100',   text: 'text-cyan-700'   },
  [UserRole.ATIVISTA]: { bg: 'bg-emerald-100', text: 'text-emerald-700' },
};

export function RoleBadge({ role, size = 'md' }: RoleBadgeProps) {
  const { bg, text } = roleColorMap[role];
  const padding = size === 'sm' ? 'px-2 py-0.5' : 'px-3 py-1';
  const fontSize = size === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <View className={`${bg} ${padding} rounded-full self-start`}>
      <Text className={`${text} ${fontSize} font-semibold`}>
        {ROLE_LABELS[role]}
      </Text>
    </View>
  );
}
