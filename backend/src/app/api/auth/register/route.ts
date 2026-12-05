import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { criarToken } from "@/lib/auth";
import { emailValido } from "@/lib/validacao";

export async function POST(req: Request) {
  const dados = await req.json().catch(() => ({}));
  const nome = String(dados.nome ?? "").trim();
  const email = String(dados.email ?? "").trim().toLowerCase();
  const senha = String(dados.senha ?? "");

  if (!nome) return Response.json({ erro: "Informe o nome" }, { status: 400 });
  if (!emailValido(email)) return Response.json({ erro: "Informe um e-mail válido" }, { status: 400 });
  if (senha.length < 6) return Response.json({ erro: "A senha precisa ter 6 caracteres ou mais" }, { status: 400 });

  const existe = await prisma.usuario.findUnique({ where: { email } });
  if (existe) return Response.json({ erro: "Este e-mail já está cadastrado" }, { status: 409 });

  const usuario = await prisma.usuario.create({
    data: { nome, email, senha: await bcrypt.hash(senha, 10) },
  });

  const token = await criarToken(usuario.id);
  return Response.json(
    { token, usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email } },
    { status: 201 }
  );
}
