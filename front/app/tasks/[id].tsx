import { useLocalSearchParams } from 'expo-router';

import { FormTarefa } from '@/components/FormTarefa';
import { useDados } from '@/contexts/DadosContext';

export default function EditarTarefa() {
  // O [id] do nome do arquivo chega aqui como parâmetro.
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tarefas } = useDados();
  const tarefa = tarefas.find((t) => t.id === Number(id));

  return tarefa ? <FormTarefa tarefa={tarefa} /> : null;
}
