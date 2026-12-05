import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { api } from '@/services/api';

type Auth = {
  logado: boolean;
  carregando: boolean;
  entrar: (email: string, senha: string) => Promise<void>;
  sair: () => Promise<void>;
};

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [logado, setLogado] = useState(false);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('token').then((token) => {
      setLogado(!!token);
      setCarregando(false);
    });
  }, []);

  async function entrar(email: string, senha: string) {
    const resposta = await api.post('/auth/login', { email, senha });
    await AsyncStorage.setItem('token', resposta.data.token);
    setLogado(true);
  }

  async function sair() {
    await AsyncStorage.removeItem('token');
    setLogado(false);
  }

  return (
    <AuthContext.Provider value={{ logado, carregando, entrar, sair }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error('useAuth precisa estar dentro de AuthProvider');
  return contexto;
}
