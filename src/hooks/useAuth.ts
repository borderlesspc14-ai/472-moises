import { useAuthContext } from '@/contexts/AuthContext';
import { UserRole } from '@/types';
import { ROLE_HOME_ROUTE } from '@/constants/roles';

/**
 * Hook principal de autenticação.
 * Exposição limpa do AuthContext com helpers utilitários derivados.
 */
export function useAuth() {
  const auth = useAuthContext();

  const role         = auth.userDoc?.role ?? null;
  const isAuthenticated = !!auth.firebaseUser && !auth.isLoading;

  /** Verifica se o usuário tem uma role específica */
  const hasRole = (targetRole: UserRole): boolean => role === targetRole;

  /** Verifica se o usuário tem no mínimo a role informada (ou superior) */
  const isAtLeast = (minimumRole: UserRole): boolean => {
    if (!role) return false;
    const hierarchy: Record<UserRole, number> = {
      [UserRole.ADMIN]:    4,
      [UserRole.COORD]:    3,
      [UserRole.LIDER]:    2,
      [UserRole.ATIVISTA]: 1,
    };
    return hierarchy[role] >= hierarchy[minimumRole];
  };

  /** Rota home do usuário logado */
  const homeRoute = role ? ROLE_HOME_ROUTE[role] : '/(auth)/login';

  return {
    ...auth,
    role,
    isAuthenticated,
    hasRole,
    isAtLeast,
    homeRoute,

    // Atalhos de role
    isAdmin:    role === UserRole.ADMIN,
    isCoord:    role === UserRole.COORD,
    isLider:    role === UserRole.LIDER,
    isAtivista: role === UserRole.ATIVISTA,
  };
}
