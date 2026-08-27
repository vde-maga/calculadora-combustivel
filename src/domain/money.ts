export function ceilToCents(value: number): number {
  if (!Number.isFinite(value)) {
    throw new Error('Valor inválido.');
  }

  if (value < 0) {
    throw new Error('O valor não pode ser negativo.');
  }

  const cents = Math.ceil(Number((value * 100).toFixed(10)));

  return cents / 100;
}

export function formatEuro(value: number): string {
  const safeValue = ceilToCents(value);

  return `${safeValue.toFixed(2).replace('.', ',')} €`;
}