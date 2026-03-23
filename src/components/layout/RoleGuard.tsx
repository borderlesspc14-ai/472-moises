import React from 'react';
import { Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { UserRole } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import { LoadingScreen } from '@/components/ui/LoadingScreen';

interface RoleGuardProps {
  /** Roles com acesso permitido */
  allowedRoles: UserRole[];
  /** Conteúdo a ser exibido se autorizado */
  children: React.ReactNode;
  /**
   * Rota para redirecionar se não autorizado.
   * Padrão: redireciona para o home da role do usuário.
   */
  fallbackRoute?: string;
}

/**
 * Componente de guarda de rota.
 * Verifica se o usuário logado tem permissão para acessar o conteúdo.
 */
export function RoleGuard({ allowedRoles, children, fallbackRoute }: RoleGuardProps) {
  const { isLoading, isAuthenticated, role, homeRoute } = useAuth();

  if (isLoading) {
    return <LoadingScreen message="Verificando permissões..." />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  if (!role || !allowedRoles.includes(role)) {
    const destination = (fallbackRoute ?? homeRoute) as Parameters<typeof Redirect>[0]['href'];
    return <Redirect href={destination} />;
  }

  return <>{children}</>;
}
