// A tela usa DD/MM/AAAA; o banco (coluna DATE) usa AAAA-MM-DD.

/** Converte "DD/MM/AAAA" para "AAAA-MM-DD". Devolve null se a data não existir. */
export function paraISO(texto: string): string | null {
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texto);
  if (!partes) return null;

  const [, dia, mes, ano] = partes;
  const data = new Date(Number(ano), Number(mes) - 1, Number(dia));
  // O Date "corrige" datas como 31/02, então conferimos se continuou igual.
  const existe = data.getDate() === Number(dia) && data.getMonth() === Number(mes) - 1;

  return existe ? `${ano}-${mes}-${dia}` : null;
}

/** Converte "AAAA-MM-DD" para "DD/MM/AAAA". */
export function paraBR(iso: string): string {
  const [ano, mes, dia] = iso.slice(0, 10).split('-');
  return `${dia}/${mes}/${ano}`;
}

/** Coloca as barras enquanto o usuário digita. */
export function mascaraData(texto: string): string {
  const numeros = texto.replace(/\D/g, '').slice(0, 8);
  return [numeros.slice(0, 2), numeros.slice(2, 4), numeros.slice(4)].filter(Boolean).join('/');
}
