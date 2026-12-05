import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';

import { Seletor } from '@/components/Seletor';
import { Botao, Cabecalho, Campo, estilos, Opcoes, Tela } from '@/components/ui';
import { Prioridade, Tarefa, useDados } from '@/contexts/DadosContext';
import { useMensagem } from '@/contexts/MensagemContext';
import { mensagemDeErro } from '@/services/api';
import { mascaraData, paraBR, paraISO } from '@/utils/data';

const PRIORIDADES: { valor: Prioridade; rotulo: string }[] = [
  { valor: 'baixa', rotulo: 'Baixa' },
  { valor: 'media', rotulo: 'Média' },
  { valor: 'alta', rotulo: 'Alta' },
];

/** Usado para criar (sem `tarefa`) e para editar (com `tarefa`). */
export function FormTarefa({ tarefa }: { tarefa?: Tarefa }) {
  const { categorias, salvarTarefa, excluirTarefa } = useDados();
  const mostrarMensagem = useMensagem();

  const [titulo, setTitulo] = useState(tarefa?.titulo ?? '');
  const [descricao, setDescricao] = useState(tarefa?.descricao ?? '');
  const [categoriaId, setCategoriaId] = useState<number | null>(tarefa?.categoria_id ?? null);
  const [prazo, setPrazo] = useState(tarefa ? paraBR(tarefa.prazo) : '');
  const [prioridade, setPrioridade] = useState<Prioridade>(tarefa?.prioridade ?? 'media');
  const [erros, setErros] = useState<{ titulo?: string; categoria?: string; prazo?: string }>({});

  const categoria = categorias.find((c) => c.id === categoriaId);

  async function salvar() {
    const prazoISO = paraISO(prazo);
    const novosErros = {
      titulo: titulo.trim() ? undefined : 'Informe o título',
      categoria: categoria ? undefined : 'Escolha uma categoria',
      prazo: prazoISO ? undefined : 'Informe uma data válida (DD/MM/AAAA)',
    };
    setErros(novosErros);
    if (!titulo.trim() || !categoria || !prazoISO) return;

    try {
      await salvarTarefa(
        {
          titulo: titulo.trim(),
          descricao: descricao.trim(),
          categoria_id: categoria.id,
          prazo: prazoISO,
          prioridade,
        },
        tarefa?.id,
      );
      mostrarMensagem('Tarefa salva com sucesso');
      router.back();
    } catch (erro) {
      mostrarMensagem(mensagemDeErro(erro), 'erro');
    }
  }

  function confirmarExclusao(id: number) {
    Alert.alert('Excluir tarefa', 'Deseja excluir esta tarefa?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await excluirTarefa(id);
            mostrarMensagem('Tarefa excluída');
            router.back();
          } catch (erro) {
            mostrarMensagem(mensagemDeErro(erro), 'erro');
          }
        },
      },
    ]);
  }

  return (
    <Tela>
      <Cabecalho
        titulo={tarefa ? 'Editar tarefa' : 'Nova tarefa'}
        acao="Cancelar"
        onAcao={() => router.back()}
      />
      <ScrollView contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
        <Campo
          rotulo="Título"
          value={titulo}
          onChangeText={setTitulo}
          maxLength={120}
          erro={erros.titulo}
        />
        <Campo
          rotulo="Descrição"
          value={descricao}
          onChangeText={setDescricao}
          multiline
          style={{ minHeight: 80, textAlignVertical: 'top' }}
        />
        <View style={estilos.grupo}>
          <Text style={estilos.rotulo}>Categoria</Text>
          <Seletor
            texto={categoria?.nome ?? 'Selecione'}
            opcoes={categorias}
            onSelecionar={setCategoriaId}
            erro={erros.categoria}
          />
        </View>
        <Campo
          rotulo="Prazo"
          value={prazo}
          onChangeText={(texto) => setPrazo(mascaraData(texto))}
          keyboardType="number-pad"
          placeholder="DD/MM/AAAA"
          erro={erros.prazo}
        />
        <View style={estilos.grupo}>
          <Text style={estilos.rotulo}>Prioridade</Text>
          <Opcoes opcoes={PRIORIDADES} valor={prioridade} onChange={setPrioridade} />
        </View>
        <Botao titulo="Salvar" onPress={salvar} />
        {tarefa && <Botao titulo="Excluir" perigo onPress={() => confirmarExclusao(tarefa.id)} />}
      </ScrollView>
    </Tela>
  );
}
