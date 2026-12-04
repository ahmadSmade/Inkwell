"use client";
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback,
  ReactNode,
} from "react";
import { api } from "@/lib/api";
export type User = { id: string; name: string; email: string };
type State = { user: User | null; loading: boolean };
type Action = { type: "SET_USER"; user: User | null };
export const authReducer = (s: State, a: Action): State =>
  a.type === "SET_USER" ? { user: a.user, loading: false } : s;
type AuthValue = State & {
  login(b: object): Promise<void>;
  register(b: object): Promise<void>;
  logout(): Promise<void>;
};
const Ctx = createContext<AuthValue | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    loading: true,
  });
  useEffect(() => {
    api("/api/auth/me")
      .then((d) => dispatch({ type: "SET_USER", user: d.user }))
      .catch(() => dispatch({ type: "SET_USER", user: null }));
  }, []);
  const login = useCallback(
    async (b: object) =>
      dispatch({
        type: "SET_USER",
        user: (
          await api("/api/auth/login", {
            method: "POST",
            body: JSON.stringify(b),
          })
        ).user,
      }),
    [],
  );
  const register = useCallback(
    async (b: object) =>
      dispatch({
        type: "SET_USER",
        user: (
          await api("/api/auth/register", {
            method: "POST",
            body: JSON.stringify(b),
          })
        ).user,
      }),
    [],
  );
  const logout = useCallback(async () => {
    await api("/api/auth/logout", { method: "POST" });
    dispatch({ type: "SET_USER", user: null });
  }, []);
  return (
    <Ctx.Provider value={{ ...state, login, register, logout }}>
      {children}
    </Ctx.Provider>
  );
}
export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}