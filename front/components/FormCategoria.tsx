import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView } from 'react-native';

import { Botao, Cabecalho, Campo, estilos, Tela } from '@/components/ui';
import { Categoria, useDados } from '@/contexts/DadosContext';
import { useMensagem } from '@/contexts/MensagemContext';
import { useExcluirCategoria } from '@/hooks/useExcluirCategoria';
import { mensagemDeErro } from '@/services/api';

/** Usado para criar (sem `categoria`) e para editar (com `categoria`). */
export function FormCategoria({ categoria }: { categoria?: Categoria }) {
  const { salvarCategoria } = useDados();
  const mostrarMensagem = useMensagem();
  const excluir = useExcluirCategoria();

  const [nome, setNome] = useState(categoria?.nome ?? '');
  const [erro, setErro] = useState<string>();

  async function salvar() {
    if (!nome.trim()) {
      setErro('Informe o nome da categoria');
      return;
    }
    try {
      await salvarCategoria(nome.trim(), categoria?.id);
      mostrarMensagem('Categoria salva com sucesso');
      router.back();
    } catch (erro) {
      mostrarMensagem(mensagemDeErro(erro), 'erro');
    }
  }

  return (
    <Tela>
      <Cabecalho
        titulo={categoria ? 'Editar categoria' : 'Nova categoria'}
        acao="Cancelar"
        onAcao={() => router.back()}
      />
      <ScrollView contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
        <Campo
          rotulo="Nome"
          value={nome}
          onChangeText={setNome}
          placeholder="Ex.: Faculdade"
          maxLength={50}
          erro={erro}
        />
        <Botao titulo="Salvar" onPress={salvar} />
        {categoria && (
          <Botao titulo="Excluir" perigo onPress={() => excluir(categoria.id, router.back)} />
        )}
      </ScrollView>
    </Tela>
  );
}
