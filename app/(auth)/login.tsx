import React, { useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { sendPasswordReset } from '@/services/firebase/auth.service';

const IS_MOCK = process.env.EXPO_PUBLIC_MOCK_MODE === 'true';

const MOCK_ACCOUNTS = [
  { role: 'ADMIN',    email: 'admin@moises.app',    color: '#7C3AED' },
  { role: 'COORD',    email: 'coord@moises.app',    color: '#1B4FCC' },
  { role: 'LIDER',    email: 'lider@moises.app',    color: '#0891B2' },
  { role: 'ATIVISTA', email: 'ativista@moises.app', color: '#059669' },
];

// ─────────────────────────────────────────────────────────────────────────────
// Validação
// ─────────────────────────────────────────────────────────────────────────────

function validateEmail(email: string): string | null {
  if (!email.trim()) return 'E-mail é obrigatório.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'E-mail inválido.';
  return null;
}

function validatePassword(password: string): string | null {
  if (!password) return 'Senha é obrigatória.';
  if (password.length < 6) return 'A senha deve ter pelo menos 6 caracteres.';
  return null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Tela de Login
// ─────────────────────────────────────────────────────────────────────────────

export default function LoginScreen() {
  const { signIn, isLoading, authError, clearError, isAuthenticated } = useAuth();

  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [emailError, setEmailError]     = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const passwordRef = useRef<TextInput>(null);

  // Se já autenticado, redireciona para a rota raiz (que faz o redirect por role)
  if (isAuthenticated) {
    return <Redirect href="/" />;
  }

  // ─── Handlers ──────────────────────────────────────────────────────────

  function handleSubmit() {
    Keyboard.dismiss();

    const emailErr    = validateEmail(email);
    const passwordErr = validatePassword(password);

    setEmailError(emailErr);
    setPasswordError(passwordErr);

    if (emailErr || passwordErr) return;

    signIn(email, password);
  }

  async function handleForgotPassword() {
    const emailErr = validateEmail(email);
    setEmailError(emailErr);

    if (emailErr) return;

    setResetLoading(true);
    try {
      await sendPasswordReset(email);
      setResetSent(true);
    } catch (error) {
      setEmailError((error as Error).message);
    } finally {
      setResetLoading(false);
    }
  }

  // ─── Render ────────────────────────────────────────────────────────────

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerClassName="flex-grow justify-center px-6 py-8"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Banner de Mock Mode */}
          {IS_MOCK && (
            <View className="bg-amber-50 border border-amber-300 rounded-2xl p-4 mb-6">
              <Text className="text-amber-800 font-bold text-sm mb-2">
                🟡 MODO PREVIEW — Firebase simulado
              </Text>
              <Text className="text-amber-700 text-xs mb-3">
                Toque em qualquer role abaixo para entrar:
              </Text>
              <View className="gap-2">
                {MOCK_ACCOUNTS.map((acc) => (
                  <Pressable
                    key={acc.role}
                    onPress={() => {
                      setEmail(acc.email);
                      setPassword('123456');
                    }}
                    className="flex-row items-center justify-between bg-white rounded-xl px-3 py-2 border border-amber-200"
                  >
                    <Text style={{ color: acc.color }} className="font-bold text-sm">
                      {acc.role}
                    </Text>
                    <Text className="text-slate-500 text-xs">{acc.email}</Text>
                  </Pressable>
                ))}
              </View>
              <Text className="text-amber-500 text-xs mt-2 text-center">
                Senha de todos: 123456
              </Text>
            </View>
          )}

          {/* Header / Branding */}
          <View className="items-center mb-10">
            <View className="w-20 h-20 bg-primary-700 rounded-3xl items-center justify-center mb-5 shadow-lg">
              <Text className="text-4xl text-white font-bold">M</Text>
            </View>
            <Text className="text-3xl font-bold text-slate-800 tracking-tight">
              Bem-vindo
            </Text>
            <Text className="text-slate-500 mt-1 text-center">
              Faça login para acessar sua conta
            </Text>
          </View>

          {/* Card do formulário */}
          <View className="bg-surface rounded-3xl p-6 shadow-sm border border-border">
            {/* Erro de autenticação */}
            {authError && (
              <ErrorMessage message={authError} onDismiss={clearError} />
            )}

            {/* Feedback de reset de senha */}
            {resetSent && (
              <View className="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3 mb-4">
                <Text className="text-emerald-700 text-sm">
                  E-mail de redefinição enviado! Verifique sua caixa de entrada.
                </Text>
              </View>
            )}

            {/* Campo E-mail */}
            <Input
              label="E-mail"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (emailError) setEmailError(null);
                if (resetSent) setResetSent(false);
              }}
              errorMessage={emailError ?? undefined}
              placeholder="seu@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />

            {/* Campo Senha */}
            <Input
              ref={passwordRef}
              label="Senha"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (passwordError) setPasswordError(null);
              }}
              errorMessage={passwordError ?? undefined}
              placeholder="••••••••"
              isPassword
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />

            {/* Esqueci minha senha */}
            <Pressable
              onPress={handleForgotPassword}
              disabled={resetLoading}
              className="self-end mb-6 -mt-2"
            >
              <Text className="text-primary-700 text-sm font-medium">
                {resetLoading ? 'Enviando...' : 'Esqueci minha senha'}
              </Text>
            </Pressable>

            {/* Botão de login */}
            <Button
              label="Entrar"
              onPress={handleSubmit}
              isLoading={isLoading}
              fullWidth
              size="lg"
            />
          </View>

          {/* Rodapé */}
          <Text className="text-center text-slate-400 text-xs mt-8">
            Acesso restrito. Caso não tenha uma conta,{'\n'}
            entre em contato com seu coordenador.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
