import { prisma } from "@/lib/prisma";
import { usuarioLogado, naoAutorizado } from "@/lib/auth";
import { idValido } from "@/lib/validacao";

type Params = { params: Promise<{ id: string }> };

async function buscarCategoria(req: Request, params: Params["params"]) {
  const usuarioId = await usuarioLogado(req);
  if (!usuarioId) return { erro: naoAutorizado() };

  const id = idValido((await params).id);
  const categoria = id
    ? await prisma.categoria.findFirst({ where: { id, usuario_id: usuarioId } })
    : null;
  if (!categoria) return { erro: Response.json({ erro: "Categoria não encontrada" }, { status: 404 }) };

  return { categoria };
}

export async function GET(req: Request, { params }: Params) {
  const { categoria, erro } = await buscarCategoria(req, params);
  if (erro) return erro;
  return Response.json(categoria);
}

export async function PUT(req: Request, { params }: Params) {
  const { categoria, erro } = await buscarCategoria(req, params);
  if (erro) return erro;

  const dados = await req.json().catch(() => ({}));
  const nome = String(dados.nome ?? "").trim();
  if (!nome) return Response.json({ erro: "Informe o nome da categoria" }, { status: 400 });

  const atualizada = await prisma.categoria.update({ where: { id: categoria.id }, data: { nome } });
  return Response.json(atualizada);
}

export async function DELETE(req: Request, { params }: Params) {
  const { categoria, erro } = await buscarCategoria(req, params);
  if (erro) return erro;

  const emUso = await prisma.tarefa.count({ where: { categoria_id: categoria.id } });
  if (emUso > 0) {
    return Response.json({ erro: "Esta categoria tem tarefas e não pode ser excluída" }, { status: 409 });
  }

  await prisma.categoria.delete({ where: { id: categoria.id } });
  return Response.json({ mensagem: "Categoria excluída" });
}
