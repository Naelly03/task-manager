import { prisma } from "@/lib/prisma";
import { usuarioLogado, naoAutorizado } from "@/lib/auth";
import { formatarTarefa } from "@/lib/validacao";
import { validarTarefa } from "./validarTarefa";

export async function GET(req: Request) {
  const usuarioId = await usuarioLogado(req);
  if (!usuarioId) return naoAutorizado();

  const tarefas = await prisma.tarefa.findMany({
    where: { usuario_id: usuarioId },
    orderBy: { prazo: "asc" },
  });
  return Response.json(tarefas.map(formatarTarefa));
}

export async function POST(req: Request) {
  const usuarioId = await usuarioLogado(req);
  if (!usuarioId) return naoAutorizado();

  const dados = await req.json().catch(() => ({}));
  const { tarefa, erro } = await validarTarefa(dados, usuarioId);
  if (!tarefa) return Response.json({ erro }, { status: 400 });

  const nova = await prisma.tarefa.create({ data: { ...tarefa, usuario_id: usuarioId } });
  return Response.json(formatarTarefa(nova), { status: 201 });
}
