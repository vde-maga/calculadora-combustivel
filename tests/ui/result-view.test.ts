import { describe, expect, it } from 'vitest';
import { resultLines } from '../../src/ui/result-view';
import type { SplitResult } from '../../src/domain/split';

describe('resultLines', () => {
  it('mostra o pagamento dos passageiros e o custo final do condutor', () => {
    const result: SplitResult = {
      total: 40,
      peopleCount: 4,
      passengersCount: 3,
      passengerPayment: 10,
      driverFinalCost: 10,
      mode: 'equal',
    };

    const lines = resultLines(result);

    expect(lines).toContain('Total gasto: 40,00 €');
    expect(lines).toContain('Pessoas no carro: 4');
    expect(lines).toContain('Cada passageiro paga ao condutor: 10,00 €');
    expect(lines).toContain('Condutor fica a pagar: 10,00 €');
  });

  it('mostra apenas o pagamento do condutor quando não há passageiros', () => {
    const result: SplitResult = {
      total: 20,
      peopleCount: 1,
      passengersCount: 0,
      passengerPayment: 0,
      driverFinalCost: 20,
      mode: 'equal',
    };

    const lines = resultLines(result);

    expect(lines).toContain('Condutor paga: 20,00 €');
    expect(lines).not.toContain('Cada passageiro paga ao condutor: 0,00 €');
  });

  it('mostra a percentagem quando o modo é driver_percent', () => {
    const result: SplitResult = {
      total: 40,
      peopleCount: 4,
      passengersCount: 3,
      passengerPayment: 10,
      driverFinalCost: 10,
      mode: 'driver_percent',
      driverPercent: 25,
    };

    const lines = resultLines(result);

    expect(lines).toContain('Percentagem paga pelo condutor: 25%');
  });
});