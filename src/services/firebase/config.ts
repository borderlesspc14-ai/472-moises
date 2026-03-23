/**
 * Configuração central do Firebase.
 *
 * O @react-native-firebase inicializa automaticamente via
 * google-services.json (Android) e GoogleService-Info.plist (iOS).
 * Este arquivo exporta as instâncias para uso em todo o app.
 */
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';

// ─────────────────────────────────────────────────────────────────────────────
// Instâncias reutilizáveis
// ─────────────────────────────────────────────────────────────────────────────

export const firebaseAuth = auth();
export const firebaseFirestore = firestore();
export const firebaseStorage = storage();

// ─────────────────────────────────────────────────────────────────────────────
// Nomes das coleções — single source of truth para evitar typos
// ─────────────────────────────────────────────────────────────────────────────

export const COLLECTIONS = {
  USERS: 'users',
  LEADS: 'leads',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// Configurações globais do Firestore
// ─────────────────────────────────────────────────────────────────────────────

firebaseFirestore.settings({
  persistence: true, // cache offline
});
