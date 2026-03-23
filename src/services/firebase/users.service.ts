import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import { COLLECTIONS, firebaseFirestore } from './config';
import { UserDocument, UserRole } from '@/types';

// ─────────────────────────────────────────────────────────────────────────────
// Referências
// ─────────────────────────────────────────────────────────────────────────────

const usersCollection = () =>
  firebaseFirestore.collection<UserDocument>(COLLECTIONS.USERS);

// ─────────────────────────────────────────────────────────────────────────────
// Leitura
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Busca o documento do usuário pelo UID.
 * Retorna null se o documento não existir.
 */
export async function getUserDocument(uid: string): Promise<UserDocument | null> {
  const snapshot = await usersCollection().doc(uid).get();
  if (!snapshot.exists) return null;
  return { ...snapshot.data(), uid: snapshot.id } as UserDocument;
}

/**
 * Retorna um subscriber em tempo real para o documento do usuário.
 * Útil para manter a role sempre atualizada.
 */
export function subscribeToUserDocument(
  uid: string,
  onUpdate: (doc: UserDocument | null) => void,
  onError?: (error: Error) => void,
): () => void {
  return usersCollection()
    .doc(uid)
    .onSnapshot(
      (snapshot) => {
        if (!snapshot.exists) {
          onUpdate(null);
          return;
        }
        onUpdate({ ...snapshot.data(), uid: snapshot.id } as UserDocument);
      },
      onError ?? ((err) => console.error('[UserService] snapshot error:', err)),
    );
}

// ─────────────────────────────────────────────────────────────────────────────
// Criação e Atualização
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Cria ou atualiza (merge) o documento do usuário no Firestore.
 * Chamado durante o processo de criação de conta.
 */
export async function upsertUserDocument(
  uid: string,
  data: Omit<UserDocument, 'uid' | 'createdAt' | 'updatedAt'> & {
    createdAt?: FirebaseFirestoreTypes.FieldValue;
  },
): Promise<void> {
  const now = firestore.FieldValue.serverTimestamp();
  await usersCollection().doc(uid).set(
    {
      ...data,
      uid,
      updatedAt: now,
      createdAt: data.createdAt ?? now,
    },
    { merge: true },
  );
}

/**
 * Atualiza campos parciais do documento do usuário.
 */
export async function updateUserDocument(
  uid: string,
  data: Partial<Omit<UserDocument, 'uid' | 'createdAt'>>,
): Promise<void> {
  const now = firestore.FieldValue.serverTimestamp();
  await usersCollection().doc(uid).update({
    ...data,
    updatedAt: now,
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Consultas por role e hierarquia
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Lista todos os usuários de uma determinada role.
 */
export async function getUsersByRole(role: UserRole): Promise<UserDocument[]> {
  const snapshot = await usersCollection()
    .where('role', '==', role)
    .where('isActive', '==', true)
    .orderBy('displayName', 'asc')
    .get();

  return snapshot.docs.map(
    (doc) => ({ ...doc.data(), uid: doc.id }) as UserDocument,
  );
}

/**
 * Lista os líderes de um coordenador específico.
 */
export async function getLideresByCoord(coordId: string): Promise<UserDocument[]> {
  const snapshot = await usersCollection()
    .where('role', '==', UserRole.LIDER)
    .where('coordId', '==', coordId)
    .where('isActive', '==', true)
    .orderBy('displayName', 'asc')
    .get();

  return snapshot.docs.map(
    (doc) => ({ ...doc.data(), uid: doc.id }) as UserDocument,
  );
}

/**
 * Lista os ativistas de um líder específico.
 */
export async function ativistasByLider(liderId: string): Promise<UserDocument[]> {
  const snapshot = await usersCollection()
    .where('role', '==', UserRole.ATIVISTA)
    .where('liderId', '==', liderId)
    .where('isActive', '==', true)
    .orderBy('displayName', 'asc')
    .get();

  return snapshot.docs.map(
    (doc) => ({ ...doc.data(), uid: doc.id }) as UserDocument,
  );
}

/**
 * Soft-deactivate: desativa um usuário sem excluir o documento.
 */
export async function deactivateUser(uid: string): Promise<void> {
  await updateUserDocument(uid, { isActive: false });
}
