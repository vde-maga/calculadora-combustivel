import { describe, expect, it } from 'vitest';
import { split } from '../../src/domain/split';

describe('modo equal', () => {
  it('divide igualmente por todos, incluindo o condutor', () => {
    const result = split({
      total: 40,
      peopleCount: 4,
      mode: 'equal',
    });

    expect(result.passengersCount).toBe(3);
    expect(result.passengerPayment).toBe(10);
    expect(result.driverFinalCost).toBe(10);
  });

  it('arredonda o pagamento dos passageiros para cima', () => {
    const result = split({
      total: 10,
      peopleCount: 3,
      mode: 'equal',
    });

    expect(result.passengerPayment).toBe(3.34);
    expect(result.driverFinalCost).toBe(3.32);
  });

  it('aceita apenas o condutor', () => {
    const result = split({
      total: 20,
      peopleCount: 1,
      mode: 'equal',
    });

    expect(result.passengersCount).toBe(0);
    expect(result.passengerPayment).toBe(0);
    expect(result.driverFinalCost).toBe(20);
  });
});

describe('modo driver_free', () => {
  it('divide apenas pelos passageiros', () => {
    const result = split({
      total: 40,
      peopleCount: 4,
      mode: 'driver_free',
    });

    expect(result.passengersCount).toBe(3);
    expect(result.passengerPayment).toBe(13.34);
    expect(result.driverFinalCost).toBe(0);
  });

  it('requer pelo menos um passageiro', () => {
    expect(() =>
      split({
        total: 10,
        peopleCount: 1,
        mode: 'driver_free',
      }),
    ).toThrow();
  });
});

describe('modo driver_percent', () => {
  it('aplica a percentagem paga pelo condutor', () => {
    const result = split({
      total: 40,
      peopleCount: 4,
      mode: 'driver_percent',
      driverPercent: 25,
    });

    expect(result.passengerPayment).toBe(10);
    expect(result.driverFinalCost).toBe(10);
  });

  it('funciona com percentagem zero', () => {
    const result = split({
      total: 40,
      peopleCount: 4,
      mode: 'driver_percent',
      driverPercent: 0,
    });

    expect(result.passengerPayment).toBe(13.34);
    expect(result.driverFinalCost).toBe(0);
  });

  it('funciona com percentagem cem', () => {
    const result = split({
      total: 40,
      peopleCount: 4,
      mode: 'driver_percent',
      driverPercent: 100,
    });

    expect(result.passengerPayment).toBe(0);
    expect(result.driverFinalCost).toBe(40);
  });

  it('valida a percentagem', () => {
    expect(() =>
      split({
        total: 40,
        peopleCount: 4,
        mode: 'driver_percent',
        driverPercent: -1,
      }),
    ).toThrow();

    expect(() =>
      split({
        total: 40,
        peopleCount: 4,
        mode: 'driver_percent',
        driverPercent: 101,
      }),
    ).toThrow();

    expect(() =>
      split({
        total: 40,
        peopleCount: 4,
        mode: 'driver_percent',
      }),
    ).toThrow();
  });
});