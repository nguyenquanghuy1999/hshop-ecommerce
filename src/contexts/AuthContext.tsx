"use client";

import {
  createContext,
  useEffect,
  useState,
  type ReactNode
} from "react";

import { auth } from "@/firebase";
import { onAuthStateChanged, type User } from "firebase/auth";

export type CachedUser = {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
};

type AuthUser = User | CachedUser | null;

type AuthContextType = {
  user: AuthUser;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const COOKIE_NAME = "account_cache";

export function AuthProvider({
  children,
  initialUser,
}: {
  children: ReactNode;
  initialUser: AuthUser;
}) {
  const [user, setUser] = useState(initialUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        const cachedUser = {
          uid: currentUser.uid,
          displayName: currentUser.displayName,
          email: currentUser.email,
          photoURL: currentUser.photoURL,
        };
        document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(cachedUser))}; Path=/; Max-Age=2592000; SameSite=Lax`;
        setUser(currentUser);
      } else {
        document.cookie = `${COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax`;
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>
  );
}

