export function emailValido(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function dataValida(texto: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return null;
  const data = new Date(texto + "T00:00:00Z");
  if (isNaN(data.getTime()) || data.toISOString().slice(0, 10) !== texto) return null;
  return data;
}

export function idValido(texto: string) {
  const id = Number(texto);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export function formatarTarefa(tarefa: { prazo: Date }) {
  return { ...tarefa, prazo: tarefa.prazo.toISOString().slice(0, 10) };
}
