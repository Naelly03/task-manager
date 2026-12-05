import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { criarToken } from "@/lib/auth";

export async function POST(req: Request) {
  const dados = await req.json().catch(() => ({}));
  const email = String(dados.email ?? "").trim().toLowerCase();
  const senha = String(dados.senha ?? "");

  if (!email || !senha) return Response.json({ erro: "Informe e-mail e senha" }, { status: 400 });

  const usuario = await prisma.usuario.findUnique({ where: { email } });
  if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
    return Response.json({ erro: "E-mail ou senha incorretos" }, { status: 401 });
  }

  const token = await criarToken(usuario.id);
  return Response.json({ token, usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email } });
}
