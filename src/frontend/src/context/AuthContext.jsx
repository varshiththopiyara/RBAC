import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { SESSION_KEY } from "@/services/axiosInstance";

const AuthContext = createContext(null);

const readSession = () => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY)) ?? null;
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);

  const persist = useCallback((next) => {
    if (next) localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    else localStorage.removeItem(SESSION_KEY);
    setSession(next);
  }, []);

  // Accepts the body returned by POST /api/auth/login
  const signIn = useCallback(
    ({ token, user, mustChangePassword }) => persist({ token, user, mustChangePassword: !!mustChangePassword }),
    [persist],
  );

  const signOut = useCallback(() => persist(null), [persist]);

  const markPasswordChanged = useCallback(() => {
    const current = readSession();
    if (current) persist({ ...current, mustChangePassword: false });
  }, [persist]);

  const value = useMemo(
    () => ({
      token: session?.token ?? null,
      user: session?.user ?? null,
      mustChangePassword: session?.mustChangePassword ?? false,
      isAuthenticated: !!session?.token,
      signIn,
      signOut,
      markPasswordChanged,
    }),
    [session, signIn, signOut, markPasswordChanged],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
