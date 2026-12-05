import { Alert } from 'react-native';

import { useDados } from '@/contexts/DadosContext';
import { useMensagem } from '@/contexts/MensagemContext';

/** Exclusão com confirmação, usada na lista e no formulário. */
export function useExcluirCategoria() {
  const { tarefas, excluirCategoria } = useDados();
  const mostrarMensagem = useMensagem();

  return (id: number, depois?: () => void) => {
    // Cada tarefa aponta para uma categoria (chave estrangeira).
    if (tarefas.some((t) => t.categoria_id === id)) {
      mostrarMensagem('Há tarefas nesta categoria', 'erro');
      return;
    }
    Alert.alert('Excluir categoria', 'Deseja excluir esta categoria?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          depois?.();
          excluirCategoria(id);
          mostrarMensagem('Categoria excluída');
        },
      },
    ]);
  };
}
