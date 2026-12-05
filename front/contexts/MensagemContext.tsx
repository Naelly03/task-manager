import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cores } from '@/constants/cores';

type Mensagem = { texto: string; tipo: 'sucesso' | 'erro' };

const MensagemContext = createContext<((texto: string, tipo?: Mensagem['tipo']) => void) | null>(
  null,
);

// Mensagem de sucesso/erro no rodapé. Fica acima das telas, por isso
// continua visível mesmo depois de o formulário fechar.
export function MensagemProvider({ children }: { children: ReactNode }) {
  const [mensagem, setMensagem] = useState<Mensagem | null>(null);
  const { bottom } = useSafeAreaInsets();

  useEffect(() => {
    if (!mensagem) return;
    const tempo = setTimeout(() => setMensagem(null), 2500);
    return () => clearTimeout(tempo);
  }, [mensagem]);

  const mostrar = (texto: string, tipo: Mensagem['tipo'] = 'sucesso') =>
    setMensagem({ texto, tipo });

  return (
    <MensagemContext.Provider value={mostrar}>
      {children}
      {mensagem && (
        <View
          pointerEvents="none"
          style={[
            estilos.caixa,
            { bottom: bottom + 70 },
            mensagem.tipo === 'erro' && estilos.caixaErro,
          ]}>
          <Text style={estilos.texto}>{mensagem.texto}</Text>
        </View>
      )}
    </MensagemContext.Provider>
  );
}

export function useMensagem() {
  const contexto = useContext(MensagemContext);
  if (!contexto) throw new Error('useMensagem precisa estar dentro de MensagemProvider');
  return contexto;
}

const estilos = StyleSheet.create({
  caixa: {
    position: 'absolute',
    left: 20,
    right: 20,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: cores.sucesso,
    backgroundColor: cores.sucessoClaro,
  },
  caixaErro: { borderColor: cores.erro, backgroundColor: '#FDE8E8' },
  texto: { textAlign: 'center', color: cores.texto },
});
