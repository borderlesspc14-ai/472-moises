import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { firebaseAuth } from './config';

// ─────────────────────────────────────────────────────────────────────────────
// Serviço de Autenticação Firebase
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Traduz os códigos de erro do Firebase Auth para mensagens amigáveis em PT-BR.
 */
function translateAuthError(code: string): string {
  const errorMap: Record<string, string> = {
    'auth/invalid-email':           'E-mail inválido.',
    'auth/user-disabled':           'Esta conta foi desativada. Fale com o administrador.',
    'auth/user-not-found':          'Usuário não encontrado.',
    'auth/wrong-password':          'Senha incorreta.',
    'auth/too-many-requests':       'Muitas tentativas. Aguarde um momento e tente novamente.',
    'auth/network-request-failed':  'Sem conexão com a internet. Verifique sua rede.',
    'auth/invalid-credential':      'Credenciais inválidas. Verifique seu e-mail e senha.',
    'auth/email-already-in-use':    'Este e-mail já está em uso.',
    'auth/weak-password':           'A senha deve ter pelo menos 6 caracteres.',
    'auth/operation-not-allowed':   'Operação não permitida.',
  };

  return errorMap[code] ?? 'Ocorreu um erro inesperado. Tente novamente.';
}

// ─────────────────────────────────────────────────────────────────────────────
// Funções de autenticação
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Login com e-mail e senha.
 * Lança um Error com mensagem traduzida em caso de falha.
 */
export async function signInWithEmail(
  email: string,
  password: string,
): Promise<FirebaseAuthTypes.UserCredential> {
  try {
    return await firebaseAuth.signInWithEmailAndPassword(email.trim(), password);
  } catch (error) {
    const firebaseError = error as FirebaseAuthTypes.NativeFirebaseAuthError;
    throw new Error(translateAuthError(firebaseError.code));
  }
}

/**
 * Logout do usuário atual.
 */
export async function signOutUser(): Promise<void> {
  try {
    await firebaseAuth.signOut();
  } catch (error) {
    const firebaseError = error as FirebaseAuthTypes.NativeFirebaseAuthError;
    throw new Error(translateAuthError(firebaseError.code));
  }
}

/**
 * Cria uma conta com e-mail e senha (uso administrativo).
 */
export async function createUserWithEmail(
  email: string,
  password: string,
): Promise<FirebaseAuthTypes.UserCredential> {
  try {
    return await firebaseAuth.createUserWithEmailAndPassword(email.trim(), password);
  } catch (error) {
    const firebaseError = error as FirebaseAuthTypes.NativeFirebaseAuthError;
    throw new Error(translateAuthError(firebaseError.code));
  }
}

/**
 * Envia e-mail de redefinição de senha.
 */
export async function sendPasswordReset(email: string): Promise<void> {
  try {
    await firebaseAuth.sendPasswordResetEmail(email.trim());
  } catch (error) {
    const firebaseError = error as FirebaseAuthTypes.NativeFirebaseAuthError;
    throw new Error(translateAuthError(firebaseError.code));
  }
}

/**
 * Subscreve as mudanças de estado de autenticação.
 * Retorna o unsubscribe para cleanup.
 */
export function onAuthStateChange(
  callback: (user: FirebaseAuthTypes.User | null) => void,
): () => void {
  return firebaseAuth.onAuthStateChanged(callback);
}
