import { prisma } from "@/lib/prisma";
import { dataValida } from "@/lib/validacao";

type DadosTarefa = {
  titulo?: unknown;
  descricao?: unknown;
  prazo?: unknown;
  categoria_id?: unknown;
  concluida?: unknown;
};

export async function validarTarefa(dados: DadosTarefa, usuarioId: number) {
  const titulo = String(dados.titulo ?? "").trim();
  const descricao = String(dados.descricao ?? "").trim();
  const prazo = dataValida(String(dados.prazo ?? ""));
  const categoriaId = Number(dados.categoria_id);

  if (!titulo) return { erro: "Informe o título" };
  if (!prazo) return { erro: "Informe uma data válida (AAAA-MM-DD)" };

  const categoria = await prisma.categoria.findFirst({
    where: { id: categoriaId || 0, usuario_id: usuarioId },
  });
  if (!categoria) return { erro: "Escolha uma categoria válida" };

  return {
    tarefa: {
      titulo,
      descricao: descricao || null,
      prazo,
      categoria_id: categoria.id,
      concluida: dados.concluida === true,
    },
  };
}
