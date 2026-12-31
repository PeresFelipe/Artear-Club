export function formatarMoeda(valor: number): string {
  if (!Number.isFinite(valor)) {
    throw new RangeError("O valor precisa ser um número finito.");
  }

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(valor);
}
