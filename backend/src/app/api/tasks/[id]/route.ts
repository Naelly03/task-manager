import { prisma } from "@/lib/prisma";
import { usuarioLogado, naoAutorizado } from "@/lib/auth";
import { idValido, formatarTarefa } from "@/lib/validacao";
import { validarTarefa } from "../validarTarefa";

type Params = { params: Promise<{ id: string }> };

async function buscarTarefa(req: Request, params: Params["params"]) {
  const usuarioId = await usuarioLogado(req);
  if (!usuarioId) return { erro: naoAutorizado() };

  const id = idValido((await params).id);
  const tarefa = id ? await prisma.tarefa.findFirst({ where: { id, usuario_id: usuarioId } }) : null;
  if (!tarefa) return { erro: Response.json({ erro: "Tarefa não encontrada" }, { status: 404 }) };

  return { tarefa, usuarioId };
}

export async function GET(req: Request, { params }: Params) {
  const { tarefa, erro } = await buscarTarefa(req, params);
  if (erro) return erro;
  return Response.json(formatarTarefa(tarefa));
}

export async function PUT(req: Request, { params }: Params) {
  const { tarefa, usuarioId, erro } = await buscarTarefa(req, params);
  if (erro) return erro;

  const dados = await req.json().catch(() => ({}));
  const validada = await validarTarefa(dados, usuarioId);
  if (!validada.tarefa) return Response.json({ erro: validada.erro }, { status: 400 });

  const concluida = typeof dados.concluida === "boolean" ? dados.concluida : tarefa.concluida;
  const atualizada = await prisma.tarefa.update({
    where: { id: tarefa.id },
    data: { ...validada.tarefa, concluida },
  });
  return Response.json(formatarTarefa(atualizada));
}

export async function DELETE(req: Request, { params }: Params) {
  const { tarefa, erro } = await buscarTarefa(req, params);
  if (erro) return erro;

  await prisma.tarefa.delete({ where: { id: tarefa.id } });
  return Response.json({ mensagem: "Tarefa excluída" });
}
