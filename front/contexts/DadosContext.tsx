import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { useAuth } from '@/contexts/AuthContext';
import { useMensagem } from '@/contexts/MensagemContext';
import { api, mensagemDeErro, naoAutorizado } from '@/services/api';


export type Prioridade = 'baixa' | 'media' | 'alta';

export type Categoria = {
  id: number;
  nome: string;
};

export type Tarefa = {
  id: number;
  titulo: string;
  descricao: string;
  categoria_id: number;
  prazo: string; // AAAA-MM-DD
  prioridade: Prioridade;
  concluida: boolean;
};

export type DadosTarefa = Omit<Tarefa, 'id' | 'concluida'>;

type Dados = {
  categorias: Categoria[];
  tarefas: Tarefa[];
  salvarCategoria: (nome: string, id?: number) => Promise<void>;
  excluirCategoria: (id: number) => Promise<void>;
  salvarTarefa: (dados: DadosTarefa, id?: number) => Promise<void>;
  alternarConcluida: (id: number) => Promise<void>;
  excluirTarefa: (id: number) => Promise<void>;
};

const DadosContext = createContext<Dados | null>(null);

export function DadosProvider({ children }: { children: ReactNode }) {
  const { logado, sair } = useAuth();
  const mostrarMensagem = useMensagem();
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  async function carregar() {
    const respostaCategorias = await api.get('/categories');
    const respostaTarefas = await api.get('/tasks');
    setCategorias(respostaCategorias.data);
    setTarefas(respostaTarefas.data);
  }

  useEffect(() => {
    if (!logado) {
      setCategorias([]);
      setTarefas([]);
      return;
    }
    carregar().catch((erro) => {
      if (naoAutorizado(erro)) sair();
      else mostrarMensagem(mensagemDeErro(erro), 'erro');
    });
  }, [logado]);

  const valor: Dados = {
    categorias,
    tarefas,
    salvarCategoria: async (nome, id) => {
      if (id) await api.put(`/categories/${id}`, { nome });
      else await api.post('/categories', { nome });
      await carregar();
    },
    excluirCategoria: async (id) => {
      await api.delete(`/categories/${id}`);
      await carregar();
    },
    salvarTarefa: async (dados, id) => {
      if (id) await api.put(`/tasks/${id}`, dados);
      else await api.post('/tasks', dados);
      await carregar();
    },
    alternarConcluida: async (id) => {
      const tarefa = tarefas.find((t) => t.id === id);
      if (!tarefa) return;
      await api.put(`/tasks/${id}`, { ...tarefa, concluida: !tarefa.concluida });
      await carregar();
    },
    excluirTarefa: async (id) => {
      await api.delete(`/tasks/${id}`);
      await carregar();
    },
  };

  return <DadosContext.Provider value={valor}>{children}</DadosContext.Provider>;
}

export function useDados() {
  const contexto = useContext(DadosContext);
  if (!contexto) throw new Error('useDados precisa estar dentro de DadosProvider');
  return contexto;
}
