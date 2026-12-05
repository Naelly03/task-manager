import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { Botao, Campo, estilos, LinkTexto, Tela } from '@/components/ui';
import { useMensagem } from '@/contexts/MensagemContext';
import { api, mensagemDeErro } from '@/services/api';

export default function Register() {
  const mostrarMensagem = useMensagem();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState<{ nome?: string; email?: string; senha?: string }>({});

  async function enviar() {
    const emailValido = /^\S+@\S+\.\S+$/.test(email.trim());
    setErros({
      nome: nome.trim() ? undefined : 'Informe o nome',
      email: emailValido ? undefined : 'Informe um e-mail válido',
      senha: senha.length >= 6 ? undefined : 'A senha precisa de 6 ou mais caracteres',
    });
    if (!nome.trim() || !emailValido || senha.length < 6) return;

    try {
      await api.post('/auth/register', { nome: nome.trim(), email: email.trim(), senha });
      mostrarMensagem('Conta criada com sucesso');
      router.back();
    } catch (erro) {
      mostrarMensagem(mensagemDeErro(erro), 'erro');
    }
  }

  return (
    <Tela>
      <ScrollView contentContainerStyle={local.conteudo} keyboardShouldPersistTaps="handled">
        <Text style={[estilos.titulo, { textAlign: 'center' }]}>Criar conta</Text>
        <Campo
          rotulo="Nome"
          value={nome}
          onChangeText={setNome}
          maxLength={100}
          erro={erros.nome}
        />
        <Campo
          rotulo="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          maxLength={150}
          erro={erros.email}
        />
        <Campo
          rotulo="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          erro={erros.senha}
        />
        <Text style={[estilos.suave, { fontSize: 13 }]}>Todos os campos são obrigatórios</Text>
        <Botao titulo="Cadastrar" onPress={enviar} />
        <LinkTexto titulo="Já tenho conta" onPress={() => router.back()} />
      </ScrollView>
    </Tela>
  );
}

const local = StyleSheet.create({
  conteudo: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 14 },
});
