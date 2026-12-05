import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { DadosProvider } from '@/contexts/DadosContext';
import { MensagemProvider } from '@/contexts/MensagemContext';

function Rotas() {
  const { logado, carregando } = useAuth();

  if (carregando) return null;

  // Stack.Protected: só deixa abrir as telas do grupo quando `guard` é true.
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={logado}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="tasks/new" />
        <Stack.Screen name="tasks/[id]" />
        <Stack.Screen name="categories/new" />
        <Stack.Screen name="categories/[id]" />
      </Stack.Protected>
      <Stack.Protected guard={!logado}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <MensagemProvider>
        <DadosProvider>
          <Rotas />
          <StatusBar style="dark" />
        </DadosProvider>
      </MensagemProvider>
    </AuthProvider>
  );
}
