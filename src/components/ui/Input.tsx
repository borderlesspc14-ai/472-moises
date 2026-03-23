import React, { forwardRef, useState } from 'react';
import {
  TextInput,
  TextInputProps,
  Text,
  View,
  Pressable,
} from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  errorMessage?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
  isPassword?: boolean;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      errorMessage,
      hint,
      leftIcon,
      rightElement,
      isPassword = false,
      ...rest
    },
    ref,
  ) => {
    const [isFocused, setIsFocused]       = useState(false);
    const [isPasswordVisible, setVisible] = useState(false);

    const hasError = !!errorMessage;

    const borderColor = hasError
      ? 'border-red-500'
      : isFocused
        ? 'border-primary-700'
        : 'border-border';

    return (
      <View className="w-full mb-4">
        {label && (
          <Text className="text-sm font-medium text-slate-700 mb-1.5">
            {label}
          </Text>
        )}

        <View
          className={`flex-row items-center bg-surface border-2 ${borderColor} rounded-2xl px-4 min-h-[52px]`}
        >
          {leftIcon && <View className="mr-3">{leftIcon}</View>}

          <TextInput
            ref={ref}
            secureTextEntry={isPassword && !isPasswordVisible}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholderTextColor="#94A3B8"
            className="flex-1 text-base text-slate-800 py-3"
            {...rest}
          />

          {isPassword ? (
            <Pressable
              onPress={() => setVisible((prev) => !prev)}
              className="ml-2 p-1"
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text className="text-primary-700 text-sm font-medium">
                {isPasswordVisible ? 'Ocultar' : 'Mostrar'}
              </Text>
            </Pressable>
          ) : (
            rightElement && <View className="ml-2">{rightElement}</View>
          )}
        </View>

        {hasError && (
          <Text className="text-red-500 text-xs mt-1.5 ml-1">{errorMessage}</Text>
        )}
        {!hasError && hint && (
          <Text className="text-slate-400 text-xs mt-1.5 ml-1">{hint}</Text>
        )}
      </View>
    );
  },
);

Input.displayName = 'Input';
