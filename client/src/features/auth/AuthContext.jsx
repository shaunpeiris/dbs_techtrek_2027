import { createContext, useContext, useEffect, useState } from "react";

import { setAuthToken, setUnauthorizedHandler } from "../../api/httpClient";
import { fetchCurrentUser, loginUser, registerUser } from "./authApi";

const TOKEN_KEY = "authToken";
const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // True while we check if a saved login still works after a page refresh
  const [isRestoring, setIsRestoring] = useState(() => Boolean(sessionStorage.getItem(TOKEN_KEY)));

  function startSession(session) {
    sessionStorage.setItem(TOKEN_KEY, session.token);
    setAuthToken(session.token);
    setUser(session.user);
  }

  function logout() {
    sessionStorage.removeItem(TOKEN_KEY);
    setAuthToken(null);
    setUser(null);
  }

  useEffect(() => {
    setUnauthorizedHandler(logout);

    const savedToken = sessionStorage.getItem(TOKEN_KEY);
    if (!savedToken) return;

    setAuthToken(savedToken);
    fetchCurrentUser()
      .then(setUser)
      // Without a user, the app shows the login page
      .catch(() => {})
      .finally(() => setIsRestoring(false));
  }, []);

  const value = {
    user,
    isRestoring,
    login: async (credentials) => startSession(await loginUser(credentials)),
    register: async (details) => startSession(await registerUser(details)),
    logout,
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}
