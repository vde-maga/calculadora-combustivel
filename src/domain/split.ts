import { ceilToCents } from './money';

export type SplitMode = 'equal' | 'driver_free' | 'driver_percent';

export interface SplitInput {
  total: number;
  peopleCount: number;
  mode: SplitMode;
  driverPercent?: number;
}

export interface SplitResult {
  total: number;
  peopleCount: number;
  passengersCount: number;
  passengerPayment: number;
  driverFinalCost: number;
  mode: SplitMode;
  driverPercent?: number;
}

export function split(input: SplitInput): SplitResult {
  const total = ceilToCents(input.total);
  const peopleCount = input.peopleCount;

  if (!Number.isInteger(peopleCount) || peopleCount < 1) {
    throw new Error('Indica pelo menos 1 pessoa no carro.');
  }

  const passengersCount = peopleCount - 1;
  const mode = input.mode;

  if (mode === 'equal') {
    if (peopleCount === 1) {
      return {
        total,
        peopleCount,
        passengersCount,
        passengerPayment: 0,
        driverFinalCost: total,
        mode,
      };
    }

    const passengerPayment = ceilToCents(total / peopleCount);
    const driverFinalCost = finalDriverCost(total, passengerPayment, passengersCount);

    return {
      total,
      peopleCount,
      passengersCount,
      passengerPayment,
      driverFinalCost,
      mode,
    };
  }

  if (mode === 'driver_free') {
    if (passengersCount < 1) {
      throw new Error('Para o condutor não pagar, é preciso haver pelo menos 1 passageiro.');
    }

    const passengerPayment = ceilToCents(total / passengersCount);
    const driverFinalCost = finalDriverCost(total, passengerPayment, passengersCount);

    return {
      total,
      peopleCount,
      passengersCount,
      passengerPayment,
      driverFinalCost,
      mode,
    };
  }

  if (mode === 'driver_percent') {
    if (passengersCount < 1) {
      throw new Error('Para dividir por percentagem, é preciso haver pelo menos 1 passageiro.');
    }

    const driverPercent = input.driverPercent;

    if (
      driverPercent === undefined ||
      !Number.isInteger(driverPercent) ||
      driverPercent < 0 ||
      driverPercent > 100
    ) {
      throw new Error('A percentagem do condutor deve ser um número inteiro entre 0 e 100.');
    }

    const passengerPortion = (total * (100 - driverPercent)) / 100;
    const passengerPayment = ceilToCents(passengerPortion / passengersCount);
    const driverFinalCost = finalDriverCost(total, passengerPayment, passengersCount);

    return {
      total,
      peopleCount,
      passengersCount,
      passengerPayment,
      driverFinalCost,
      mode,
      driverPercent,
    };
  }

  throw new Error('Modo de divisão inválido.');
}

function finalDriverCost(
  total: number,
  passengerPayment: number,
  passengersCount: number,
): number {
  const rawDriverCost = total - passengerPayment * passengersCount;

  if (rawDriverCost <= 0) {
    return 0;
  }

  return ceilToCents(rawDriverCost);
}