import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { AuthContextValue, AuthUser, UserDocument } from '@/types';
import { onAuthStateChange, signInWithEmail, signOutUser } from '@/services/firebase/auth.service';
import { subscribeToUserDocument } from '@/services/firebase/users.service';


const AuthContext = createContext<AuthContextValue | undefined>(undefined);


export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<AuthUser | null>(null);
  const [userDoc, setUserDoc]           = useState<UserDocument | null>(null);
  const [isLoading, setIsLoading]       = useState(true);
  const [authError, setAuthError]       = useState<string | null>(null);

  const firestoreUnsubRef = useRef<(() => void) | null>(null);


  useEffect(() => {
    const unsubAuth = onAuthStateChange(
      (user: FirebaseAuthTypes.User | null) => {
        if (firestoreUnsubRef.current) {
          firestoreUnsubRef.current();
          firestoreUnsubRef.current = null;
        }

        if (!user) {
          setFirebaseUser(null);
          setUserDoc(null);
          setIsLoading(false);
          return;
        }

        const mappedUser: AuthUser = {
          uid:         user.uid,
          email:       user.email,
          displayName: user.displayName,
          photoURL:    user.photoURL,
        };
        setFirebaseUser(mappedUser);

        firestoreUnsubRef.current = subscribeToUserDocument(
          user.uid,
          (doc) => {
            setUserDoc(doc);
            setIsLoading(false);
          },
          (err) => {
            console.error('[AuthContext] Firestore subscription error:', err);
            setIsLoading(false);
          },
        );
      },
    );

    return () => {
      unsubAuth();
      if (firestoreUnsubRef.current) {
        firestoreUnsubRef.current();
      }
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    setAuthError(null);
    try {
      await signInWithEmail(email, password);
    } catch (error) {
      setAuthError((error as Error).message);
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setIsLoading(true);
    try {
      await signOutUser();
    } catch (error) {
      setAuthError((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => setAuthError(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      firebaseUser,
      userDoc,
      isLoading,
      authError,
      signIn,
      signOut,
      clearError,
    }),
    [firebaseUser, userDoc, isLoading, authError, signIn, signOut, clearError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext deve ser usado dentro de <AuthProvider>');
  }
  return context;
}
