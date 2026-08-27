import type { SplitResult } from '../domain/split';
import { formatEuro } from '../domain/money';

export function resultLines(result: SplitResult): string[] {
  const lines: string[] = [
    `Total gasto: ${formatEuro(result.total)}`,
    `Pessoas no carro: ${result.peopleCount}`,
  ];

  if (result.passengersCount === 0) {
    lines.push(`Condutor paga: ${formatEuro(result.driverFinalCost)}`);
    return lines;
  }

  lines.push(`Cada passageiro paga ao condutor: ${formatEuro(result.passengerPayment)}`);
  lines.push(`Condutor fica a pagar: ${formatEuro(result.driverFinalCost)}`);

  if (result.mode === 'driver_percent' && result.driverPercent !== undefined) {
    lines.push(`Percentagem paga pelo condutor: ${result.driverPercent}%`);
  }

  return lines;
}