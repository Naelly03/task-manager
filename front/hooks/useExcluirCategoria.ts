import { Alert } from 'react-native';

import { useDados } from '@/contexts/DadosContext';
import { useMensagem } from '@/contexts/MensagemContext';
import { mensagemDeErro } from '@/services/api';

export function useExcluirCategoria() {
  const { tarefas, excluirCategoria } = useDados();
  const mostrarMensagem = useMensagem();

  return (id: number, depois?: () => void) => {
    if (tarefas.some((t) => t.categoria_id === id)) {
      mostrarMensagem('Há tarefas nesta categoria', 'erro');
      return;
    }
    Alert.alert('Excluir categoria', 'Deseja excluir esta categoria?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await excluirCategoria(id);
            mostrarMensagem('Categoria excluída');
            depois?.();
          } catch (erro) {
            mostrarMensagem(mensagemDeErro(erro), 'erro');
          }
        },
      },
    ]);
  };
}
