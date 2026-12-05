import { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cores } from '@/constants/cores';

/** Base de todas as telas: respeita o entalhe e o teclado. */
export function Tela({ children, nasAbas }: { children: ReactNode; nasAbas?: boolean }) {
  return (
    <SafeAreaView style={estilos.tela} edges={nasAbas ? ['top'] : ['top', 'bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        {children}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/** Título à esquerda e uma ação (Sair, Cancelar) à direita. */
export function Cabecalho({
  titulo,
  acao,
  onAcao,
}: {
  titulo: string;
  acao: string;
  onAcao: () => void;
}) {
  return (
    <View style={estilos.cabecalho}>
      <Text style={estilos.titulo}>{titulo}</Text>
      <Pressable onPress={onAcao} hitSlop={12}>
        <Text style={estilos.link}>{acao}</Text>
      </Pressable>
    </View>
  );
}

/** Campo de texto com rótulo e erro em vermelho abaixo. */
export function Campo({
  rotulo,
  erro,
  style,
  ...props
}: TextInputProps & { rotulo: string; erro?: string }) {
  return (
    <View style={estilos.grupo}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <TextInput
        accessibilityLabel={rotulo}
        placeholderTextColor={cores.textoSuave}
        style={[estilos.entrada, !!erro && { borderColor: cores.erro }, style]}
        {...props}
      />
      {!!erro && <Text style={estilos.erro}>{erro}</Text>}
    </View>
  );
}

export function Botao({
  titulo,
  onPress,
  perigo,
}: {
  titulo: string;
  onPress: () => void;
  perigo?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        estilos.botao,
        perigo && { borderColor: cores.erro, backgroundColor: cores.fundo },
        pressed && { opacity: 0.6 },
      ]}>
      <Text style={[estilos.botaoTexto, { color: perigo ? cores.erro : cores.fundo }]}>
        {titulo}
      </Text>
    </Pressable>
  );
}

/** Link de texto centralizado (Criar conta, Já tenho conta). */
export function LinkTexto({ titulo, onPress }: { titulo: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} hitSlop={12}>
      <Text style={[estilos.link, { textAlign: 'center' }]}>{titulo}</Text>
    </Pressable>
  );
}

/** Botões lado a lado em que só um fica marcado. */
export function Opcoes<T extends string>({
  opcoes,
  valor,
  onChange,
}: {
  opcoes: { valor: T; rotulo: string }[];
  valor: T;
  onChange: (valor: T) => void;
}) {
  return (
    <View style={estilos.opcoes}>
      {opcoes.map((opcao) => {
        const marcada = opcao.valor === valor;
        return (
          <Pressable
            key={opcao.valor}
            accessibilityRole="button"
            accessibilityState={{ selected: marcada }}
            onPress={() => onChange(opcao.valor)}
            style={[estilos.opcao, marcada && estilos.opcaoMarcada]}>
            <Text style={marcada ? estilos.opcaoTextoMarcado : estilos.suave}>{opcao.rotulo}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Botão "+" no canto inferior direito. */
export function BotaoMais({ rotulo, onPress }: { rotulo: string; onPress: () => void }) {
  return (
    <Pressable accessibilityLabel={rotulo} onPress={onPress} style={estilos.mais}>
      <Text style={estilos.maisTexto}>+</Text>
    </Pressable>
  );
}

export const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { padding: 20, gap: 14 },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  titulo: { fontSize: 20, fontWeight: 'bold', color: cores.azulEscuro },
  link: { color: cores.azul },
  suave: { color: cores.textoSuave },
  grupo: { gap: 6 },
  rotulo: { color: cores.textoSuave },
  entrada: {
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 10,
    padding: 12,
    color: cores.texto,
  },
  erro: { color: cores.erro, fontSize: 13 },
  botao: {
    borderWidth: 2,
    borderColor: cores.azul,
    backgroundColor: cores.azul,
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  botaoTexto: { fontWeight: 'bold', color: cores.texto },
  opcoes: { flexDirection: 'row', gap: 8 },
  opcao: {
    flex: 1,
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 10,
  },
  opcaoMarcada: { borderColor: cores.azul, backgroundColor: cores.azulClaro },
  opcaoTextoMarcado: { fontWeight: 'bold', color: cores.azulEscuro },
  cartao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: cores.borda,
    borderLeftWidth: 4,
    borderLeftColor: cores.azul,
    borderRadius: 10,
  },
  lista: { paddingHorizontal: 20, paddingTop: 4, paddingBottom: 96, gap: 12 },
  vazio: { textAlign: 'center', marginTop: 40, color: cores.textoSuave },
  mais: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: cores.azul,
    backgroundColor: cores.azul,
    alignItems: 'center',
    justifyContent: 'center',
  },
  maisTexto: { fontSize: 26, color: cores.fundo },
});
