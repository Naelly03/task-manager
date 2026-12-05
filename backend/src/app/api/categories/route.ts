import { prisma } from "@/lib/prisma";
import { usuarioLogado, naoAutorizado } from "@/lib/auth";

export async function GET(req: Request) {
  const usuarioId = await usuarioLogado(req);
  if (!usuarioId) return naoAutorizado();

  const categorias = await prisma.categoria.findMany({
    where: { usuario_id: usuarioId },
    orderBy: { nome: "asc" },
  });
  return Response.json(categorias);
}

export async function POST(req: Request) {
  const usuarioId = await usuarioLogado(req);
  if (!usuarioId) return naoAutorizado();

  const dados = await req.json().catch(() => ({}));
  const nome = String(dados.nome ?? "").trim();
  if (!nome) return Response.json({ erro: "Informe o nome da categoria" }, { status: 400 });

  const categoria = await prisma.categoria.create({ data: { nome, usuario_id: usuarioId } });
  return Response.json(categoria, { status: 201 });
}
