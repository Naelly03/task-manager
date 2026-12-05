import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { Seletor } from '@/components/Seletor';
import { BotaoMais, Cabecalho, estilos, Opcoes, Tela } from '@/components/ui';
import { cores } from '@/constants/cores';
import { useAuth } from '@/contexts/AuthContext';
import { useDados } from '@/contexts/DadosContext';
import { useMensagem } from '@/contexts/MensagemContext';
import { mensagemDeErro } from '@/services/api';
import { paraBR } from '@/utils/data';

type Situacao = 'todas' | 'pendentes' | 'concluidas';

const SITUACOES: { valor: Situacao; rotulo: string }[] = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'pendentes', rotulo: 'Pendentes' },
  { valor: 'concluidas', rotulo: 'Concluídas' },
];

const NOMES_PRIORIDADE = { baixa: 'Baixa', media: 'Média', alta: 'Alta' };

export default function Tasks() {
  const { sair } = useAuth();
  const { tarefas, categorias, alternarConcluida } = useDados();
  const mostrarMensagem = useMensagem();
  const [situacao, setSituacao] = useState<Situacao>('todas');
  const [categoriaId, setCategoriaId] = useState<number | null>(null);

  const categoriaFiltro = categorias.find((c) => c.id === categoriaId);

  // Filtros por situação e por categoria (RF14 e RF15)
  const visiveis = tarefas.filter(
    (t) =>
      (situacao === 'todas' || t.concluida === (situacao === 'concluidas')) &&
      (!categoriaFiltro || t.categoria_id === categoriaFiltro.id),
  );

  return (
    <Tela nasAbas>
      <Cabecalho titulo="Minhas tarefas" acao="Sair" onAcao={sair} />
      <View style={local.filtros}>
        <Opcoes opcoes={SITUACOES} valor={situacao} onChange={setSituacao} />
        <Seletor
          texto={`Categoria: ${categoriaFiltro?.nome ?? 'todas'}`}
          opcoes={[{ id: null, nome: 'Todas' }, ...categorias]}
          onSelecionar={setCategoriaId}
        />
      </View>

      <FlatList
        data={visiveis}
        keyExtractor={(t) => String(t.id)}
        contentContainerStyle={estilos.lista}
        ListEmptyComponent={<Text style={estilos.vazio}>Nenhuma tarefa por aqui</Text>}
        renderItem={({ item }) => {
          const categoria = categorias.find((c) => c.id === item.categoria_id)?.nome;
          const detalhes = item.concluida
            ? `${categoria} · concluída`
            : `${categoria} · ${paraBR(item.prazo).slice(0, 5)} · ${NOMES_PRIORIDADE[item.prioridade]}`;

          return (
            <Pressable
              style={estilos.cartao}
              onPress={() =>
                router.push({ pathname: '/tasks/[id]', params: { id: String(item.id) } })
              }>
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: item.concluida }}
                accessibilityLabel={`Concluir ${item.titulo}`}
                hitSlop={12}
                onPress={() =>
                  alternarConcluida(item.id).catch((erro) =>
                    mostrarMensagem(mensagemDeErro(erro), 'erro'),
                  )
                }>
                <Ionicons
                  name={item.concluida ? 'checkbox' : 'square-outline'}
                  size={24}
                  color={item.concluida ? cores.azul : cores.borda}
                />
              </Pressable>
              <View style={{ flex: 1 }}>
                <Text style={[estilos.botaoTexto, item.concluida && estilos.suave]}>
                  {item.titulo}
                </Text>
                <Text style={[estilos.suave, { fontSize: 13 }]}>{detalhes}</Text>
              </View>
            </Pressable>
          );
        }}
      />
      <BotaoMais rotulo="Nova tarefa" onPress={() => router.push('/tasks/new')} />
    </Tela>
  );
}

const local = StyleSheet.create({
  filtros: { paddingHorizontal: 20, paddingBottom: 12, gap: 10 },
});
