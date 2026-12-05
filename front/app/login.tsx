import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { Botao, Campo, estilos, LinkTexto, Tela } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import { useMensagem } from '@/contexts/MensagemContext';
import { mensagemDeErro } from '@/services/api';

export default function Login() {
  const { entrar } = useAuth();
  const mostrarMensagem = useMensagem();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState<{ email?: string; senha?: string }>({});

  async function enviar() {
    const emailValido = /^\S+@\S+\.\S+$/.test(email.trim());
    setErros({
      email: emailValido ? undefined : 'Informe um e-mail válido',
      senha: senha ? undefined : 'Informe a senha',
    });
    if (!emailValido || !senha) return;

    try {
      await entrar(email.trim(), senha);
    } catch (erro) {
      mostrarMensagem(mensagemDeErro(erro), 'erro');
    }
  }

  return (
    <Tela>
      <ScrollView contentContainerStyle={local.conteudo} keyboardShouldPersistTaps="handled">
        <Text style={[estilos.titulo, local.centro]}>Task Manager</Text>
        <Text style={[estilos.suave, local.centro]}>Organize suas tarefas</Text>
        <Campo
          rotulo="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          erro={erros.email}
        />
        <Campo
          rotulo="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          erro={erros.senha}
        />
        <Botao titulo="Entrar" onPress={enviar} />
        <LinkTexto titulo="Criar conta" onPress={() => router.push('/register')} />
      </ScrollView>
    </Tela>
  );
}

const local = StyleSheet.create({
  conteudo: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 14 },
  centro: { textAlign: 'center' },
});
