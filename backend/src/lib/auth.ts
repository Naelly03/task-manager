import { SignJWT, jwtVerify } from "jose";

const chave = new TextEncoder().encode(process.env.JWT_SECRET);

export async function criarToken(usuarioId: number) {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(usuarioId))
    .setExpirationTime("7d")
    .sign(chave);
}

export async function usuarioLogado(req: Request) {
  const cabecalho = req.headers.get("authorization");
  if (!cabecalho || !cabecalho.startsWith("Bearer ")) return null;

  try {
    const { payload } = await jwtVerify(cabecalho.slice(7), chave);
    const id = Number(payload.sub);
    return id > 0 ? id : null;
  } catch {
    return null;
  }
}

export function naoAutorizado() {
  return Response.json({ erro: "Faça login para continuar" }, { status: 401 });
}
