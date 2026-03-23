import React, { useEffect } from 'react';
import { Redirect } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useAuth } from '@/hooks/useAuth';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { UserRole } from '@/types';

/**
 * Rota raiz — ponto de entrada do roteamento.
 *
 * Lógica:
 * 1. Enquanto o Firebase Auth estiver carregando → exibe loading e mantém splash
 * 2. Se não autenticado → redireciona para login
 * 3. Se autenticado → redireciona para o dashboard correto conforme a role
 *
 * O ativista é redirecionado para seu "escritório" (dashboard do ativista).
 */
export default function Index() {
  const { isLoading, isAuthenticated, role } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  if (isLoading) {
    return <LoadingScreen message="Iniciando..." />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  // Redireciona para o dashboard correto conforme a role
  switch (role) {
    case UserRole.ADMIN:
      return <Redirect href="/(admin)" />;
    case UserRole.COORD:
      return <Redirect href="/(coord)" />;
    case UserRole.LIDER:
      return <Redirect href="/(lider)" />;
    case UserRole.ATIVISTA:
      return <Redirect href="/(ativista)" />;
    default:
      // Role desconhecida ou documento ainda sendo criado — volta pro login
      return <Redirect href="/(auth)/login" />;
  }
}
