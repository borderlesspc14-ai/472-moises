import { UserRole } from '@/types';

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.ADMIN]:    'Administrador',
  [UserRole.COORD]:    'Coordenador',
  [UserRole.LIDER]:    'Líder',
  [UserRole.ATIVISTA]: 'Ativista',
};

export const ROLE_COLORS: Record<UserRole, string> = {
  [UserRole.ADMIN]:    '#7C3AED', // violet
  [UserRole.COORD]:    '#1B4FCC', // primary blue
  [UserRole.LIDER]:    '#0891B2', // cyan
  [UserRole.ATIVISTA]: '#059669', // emerald
};

export const ROLE_HOME_ROUTE: Record<UserRole, string> = {
  [UserRole.ADMIN]:    '/(admin)',
  [UserRole.COORD]:    '/(coord)',
  [UserRole.LIDER]:    '/(lider)',
  [UserRole.ATIVISTA]: '/(ativista)',
};

export const ROLE_MAX_MEMBERS: Partial<Record<UserRole, number>> = {
  [UserRole.COORD]:    20,
  [UserRole.LIDER]:    7,
};

export const ROLE_HIERARCHY: Record<UserRole, number> = {
  [UserRole.ADMIN]:    4,
  [UserRole.COORD]:    3,
  [UserRole.LIDER]:    2,
  [UserRole.ATIVISTA]: 1,
};

export function canManage(sourceRole: UserRole, targetRole: UserRole): boolean {
  return ROLE_HIERARCHY[sourceRole] > ROLE_HIERARCHY[targetRole];
}
