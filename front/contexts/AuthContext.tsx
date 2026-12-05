import { createContext, ReactNode, useContext, useState } from 'react';

// TEMPORÁRIO: só guarda se está logado, sem conferir e-mail e senha.
// Na integração: chamar POST /auth/login e salvar o token no AsyncStorage.
type Auth = {
  logado: boolean;
  entrar: () => void;
  sair: () => void;
};

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [logado, setLogado] = useState(false);

  return (
    <AuthContext.Provider
      value={{ logado, entrar: () => setLogado(true), sair: () => setLogado(false) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error('useAuth precisa estar dentro de AuthProvider');
  return contexto;
}
