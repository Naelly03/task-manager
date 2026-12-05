import { createContext, ReactNode, useContext, useState } from 'react';

// TEMPORÁRIO: os dados ficam só na memória e somem ao fechar o app.
// Na integração: trocar o corpo de cada função por uma chamada à API com Axios.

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
  salvarCategoria: (nome: string, id?: number) => void;
  excluirCategoria: (id: number) => void;
  salvarTarefa: (dados: DadosTarefa, id?: number) => void;
  alternarConcluida: (id: number) => void;
  excluirTarefa: (id: number) => void;
};

const DadosContext = createContext<Dados | null>(null);

const proximoId = (lista: { id: number }[]) => Math.max(0, ...lista.map((item) => item.id)) + 1;

export function DadosProvider({ children }: { children: ReactNode }) {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  const valor: Dados = {
    categorias,
    tarefas,
    salvarCategoria: (nome, id) =>
      setCategorias((atual) =>
        id
          ? atual.map((c) => (c.id === id ? { ...c, nome } : c))
          : [...atual, { id: proximoId(atual), nome }],
      ),
    excluirCategoria: (id) => setCategorias((atual) => atual.filter((c) => c.id !== id)),
    salvarTarefa: (dados, id) =>
      setTarefas((atual) =>
        id
          ? atual.map((t) => (t.id === id ? { ...t, ...dados } : t))
          : [...atual, { ...dados, id: proximoId(atual), concluida: false }],
      ),
    alternarConcluida: (id) =>
      setTarefas((atual) =>
        atual.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)),
      ),
    excluirTarefa: (id) => setTarefas((atual) => atual.filter((t) => t.id !== id)),
  };

  return <DadosContext.Provider value={valor}>{children}</DadosContext.Provider>;
}

export function useDados() {
  const contexto = useContext(DadosContext);
  if (!contexto) throw new Error('useDados precisa estar dentro de DadosProvider');
  return contexto;
}
