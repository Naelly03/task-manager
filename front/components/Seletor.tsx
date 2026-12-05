import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { estilos } from '@/components/ui';
import { cores } from '@/constants/cores';

/** Lista suspensa ("Categoria ▾") feita com Modal, sem biblioteca extra. */
export function Seletor({
  texto,
  opcoes,
  onSelecionar,
  erro,
}: {
  texto: string;
  opcoes: { id: number | null; nome: string }[];
  onSelecionar: (id: number | null) => void;
  erro?: string;
}) {
  const [aberto, setAberto] = useState(false);

  return (
    <>
      <Pressable
        accessibilityRole="button"
        onPress={() => setAberto(true)}
        style={[estilos.entrada, local.campo, !!erro && { borderColor: cores.erro }]}>
        <Text style={{ color: cores.texto }}>{texto}</Text>
        <Text style={estilos.suave}>▾</Text>
      </Pressable>
      {!!erro && <Text style={estilos.erro}>{erro}</Text>}

      <Modal visible={aberto} transparent animationType="fade" onRequestClose={() => setAberto(false)}>
        <Pressable style={local.fundo} onPress={() => setAberto(false)}>
          <ScrollView style={local.caixa}>
            {opcoes.length === 0 && (
              <Text style={local.opcao}>Cadastre uma categoria primeiro</Text>
            )}
            {opcoes.map((opcao) => (
              <Pressable
                key={opcao.id ?? 'todas'}
                onPress={() => {
                  onSelecionar(opcao.id);
                  setAberto(false);
                }}>
                <Text style={local.opcao}>{opcao.nome}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </Pressable>
      </Modal>
    </>
  );
}

const local = StyleSheet.create({
  campo: { flexDirection: 'row', justifyContent: 'space-between' },
  fundo: { flex: 1, justifyContent: 'center', padding: 32, backgroundColor: 'rgba(0,0,0,0.4)' },
  caixa: { flexGrow: 0, maxHeight: 360, borderRadius: 10, backgroundColor: cores.fundo },
  opcao: { padding: 16, color: cores.texto },
});
