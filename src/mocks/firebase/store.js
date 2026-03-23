/**
 * Banco de dados em memória para o modo mock.
 * Simula os dados reais do Firestore durante o desenvolvimento no Expo Go.
 */

// ─────────────────────────────────────────────────────────────────────────────
// Usuários de teste — use estas credenciais para testar cada role
// ─────────────────────────────────────────────────────────────────────────────

const now = new Date();

const MOCK_USERS_AUTH = [
  { uid: 'uid-admin-001',    email: 'admin@moises.app',    password: '123456', displayName: 'Admin Silva' },
  { uid: 'uid-coord-001',   email: 'coord@moises.app',    password: '123456', displayName: 'Coord Santos' },
  { uid: 'uid-lider-001',   email: 'lider@moises.app',    password: '123456', displayName: 'Lider Oliveira' },
  { uid: 'uid-ativ-001',    email: 'ativista@moises.app', password: '123456', displayName: 'João Ativista' },
];

const MOCK_FIRESTORE = {
  users: {
    'uid-admin-001': {
      uid: 'uid-admin-001',
      email: 'admin@moises.app',
      displayName: 'Admin Silva',
      role: 'ADMIN',
      isActive: true,
      createdAt: now,
      updatedAt: now,
    },
    'uid-coord-001': {
      uid: 'uid-coord-001',
      email: 'coord@moises.app',
      displayName: 'Coord Santos',
      role: 'COORD',
      isActive: true,
      createdAt: now,
      updatedAt: now,
    },
    'uid-lider-001': {
      uid: 'uid-lider-001',
      email: 'lider@moises.app',
      displayName: 'Lider Oliveira',
      role: 'LIDER',
      rootPath: 'uid-coord-001',
      coordId: 'uid-coord-001',
      isActive: true,
      createdAt: now,
      updatedAt: now,
    },
    'uid-ativ-001': {
      uid: 'uid-ativ-001',
      email: 'ativista@moises.app',
      displayName: 'João Ativista',
      role: 'ATIVISTA',
      rootPath: 'uid-coord-001/uid-lider-001',
      coordId: 'uid-coord-001',
      liderId: 'uid-lider-001',
      isActive: true,
      createdAt: now,
      updatedAt: now,
    },
  },
  leads: {},
};

module.exports = { MOCK_USERS_AUTH, MOCK_FIRESTORE };
