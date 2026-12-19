import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, googleAuthProvider } from './lib/firebase.ts';
import { signInWithPopup, signOut, User, onAuthStateChanged, GoogleAuthProvider } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: () => Promise<string | null>;
  logOut: () => Promise<void>;
  getToken: () => Promise<string | null>;
  getGoogleAccessToken: () => string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

let isSigningIn = false;

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        sessionStorage.removeItem('google_access_token');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const signIn = async (): Promise<string | null> => {
    if (isSigningIn) {
      console.warn('Sign-in popup is already open.');
      return null;
    }
    isSigningIn = true;
    try {
      // Force prompt to ensure new scopes (like Gmail) are granted
      googleAuthProvider.setCustomParameters({
        prompt: 'consent'
      });
      const result = await signInWithPopup(auth, googleAuthProvider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      if (credential?.accessToken) {
        sessionStorage.setItem('google_access_token', credential.accessToken);
        return credential.accessToken;
      }
      return null;
    } catch (error: any) {
      if (error.code === 'auth/popup-closed-by-user') {
        console.warn('Sign-in popup was closed by the user.');
      } else {
        console.error('Error signing in:', error);
      }
      return null;
    } finally {
      isSigningIn = false;
    }
  };

  const logOut = async () => {
    try {
      await signOut(auth);
      sessionStorage.removeItem('google_access_token');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const getToken = async () => {
    if (!user) return null;
    return await user.getIdToken();
  };
  
  const getGoogleAccessToken = () => {
    return sessionStorage.getItem('google_access_token');
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, logOut, getToken, getGoogleAccessToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
