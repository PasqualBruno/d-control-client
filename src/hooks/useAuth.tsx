import React, { createContext, useContext, useState } from "react";

type AuthContextData = {
  isLogged: boolean;
  signIn: () => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLogged, setIsLogged] = useState(false);

  console.log(isLogged);

  function signIn() {
    setIsLogged(true);
  }

  function signOut() {
    console.log("deslogado");
    setIsLogged(false);
  }

  return (
    <AuthContext.Provider value={{ isLogged, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
