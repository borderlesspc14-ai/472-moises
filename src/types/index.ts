import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export enum UserRole {
  ADMIN = 'ADMIN',
  COORD = 'COORD',
  LIDER = 'LIDER',
  ATIVISTA = 'ATIVISTA',
}

export interface UserDocument {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;

  rootPath?: string;

  coordId?: string;

  liderId?: string;

  maxMembers?: number;

  isActive: boolean;

  createdAt: FirebaseFirestoreTypes.Timestamp;
  updatedAt: FirebaseFirestoreTypes.Timestamp;
}



export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export interface AuthContextValue {
  /** Usuário autenticado no Firebase Auth */
  firebaseUser: AuthUser | null;
  /** Documento completo do Firestore com role e metadados */
  userDoc: UserDocument | null;
  /** Estado de carregamento (auth + Firestore) */
  isLoading: boolean;
  /** Erro de autenticação */
  authError: string | null;
  /** Faz login com e-mail e senha */
  signIn: (email: string, password: string) => Promise<void>;
  /** Faz logout */
  signOut: () => Promise<void>;
  /** Limpa o erro de autenticação */
  clearError: () => void;
}


export type LeadStatus = 'NOVO' | 'APROVADO' | 'INVALIDADO' | 'PENDENTE';

export interface LeadDocument {
  id: string;
  nome: string;
  telefone: string;
  email?: string;
  bairro?: string;
  dataNascimento?: FirebaseFirestoreTypes.Timestamp;

  /** Path de rastreabilidade: "ID_COORD/ID_LIDER/ID_ATIVISTA" */
  rootPath: string;

  coordId: string;
  liderId: string;
  ativistaId: string;

  status: LeadStatus;
  motivoInvalidacao?: string;

  /** Soft delete: quando presente, o lead é excluído das contagens */
  deletedAt?: FirebaseFirestoreTypes.Timestamp;

  createdAt: FirebaseFirestoreTypes.Timestamp;
  updatedAt: FirebaseFirestoreTypes.Timestamp;
}


export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
