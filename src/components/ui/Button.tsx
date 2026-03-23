import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
  View,
} from 'react-native';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize    = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, { container: string; text: string }> = {
  primary:   { container: 'bg-primary-700 active:bg-primary-800',            text: 'text-white font-semibold' },
  secondary: { container: 'bg-secondary active:bg-secondary-600',             text: 'text-white font-semibold' },
  outline:   { container: 'border-2 border-primary-700 bg-transparent active:bg-primary-50', text: 'text-primary-700 font-semibold' },
  ghost:     { container: 'bg-transparent active:bg-slate-100',               text: 'text-primary-700 font-medium' },
  danger:    { container: 'bg-red-500 active:bg-red-600',                     text: 'text-white font-semibold' },
};

const sizeStyles: Record<ButtonSize, { container: string; text: string }> = {
  sm: { container: 'px-4 py-2 rounded-xl',   text: 'text-sm' },
  md: { container: 'px-6 py-3.5 rounded-2xl', text: 'text-base' },
  lg: { container: 'px-8 py-4 rounded-2xl',   text: 'text-lg' },
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || isLoading;
  const { container: variantContainer, text: variantText } = variantStyles[variant];
  const { container: sizeContainer, text: sizeText }       = sizeStyles[size];

  return (
    <Pressable
      {...rest}
      disabled={isDisabled}
      className={[
        'flex-row items-center justify-center',
        sizeContainer,
        variantContainer,
        fullWidth ? 'w-full' : 'self-start',
        isDisabled ? 'opacity-50' : '',
      ].join(' ')}
    >
      {isLoading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' || variant === 'ghost' ? '#1B4FCC' : '#FFFFFF'}
        />
      ) : (
        <>
          {leftIcon && <View className="mr-2">{leftIcon}</View>}
          <Text className={`${variantText} ${sizeText}`}>{label}</Text>
          {rightIcon && <View className="ml-2">{rightIcon}</View>}
        </>
      )}
    </Pressable>
  );
}
