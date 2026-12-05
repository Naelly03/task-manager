import { useLocalSearchParams } from 'expo-router';

import { FormCategoria } from '@/components/FormCategoria';
import { useDados } from '@/contexts/DadosContext';

export default function EditarCategoria() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { categorias } = useDados();
  const categoria = categorias.find((c) => c.id === Number(id));

  return categoria ? <FormCategoria categoria={categoria} /> : null;
}
