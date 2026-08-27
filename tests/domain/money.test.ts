import { describe, expect, it } from 'vitest';
import { ceilToCents, formatEuro } from '../../src/domain/money';

describe('ceilToCents', () => {
  it('arredonda sempre para cima ao cêntimo seguinte', () => {
    expect(ceilToCents(3.333)).toBe(3.34);
    expect(ceilToCents(0.001)).toBe(0.01);
    expect(ceilToCents(10)).toBe(10);
    expect(ceilToCents(10.0001)).toBe(10.01);
  });

  it('não aceita valores negativos', () => {
    expect(() => ceilToCents(-1)).toThrow();
  });

  it('não aceita valores inválidos', () => {
    expect(() => ceilToCents(Number.NaN)).toThrow();
    expect(() => ceilToCents(Number.POSITIVE_INFINITY)).toThrow();
  });
});

describe('formatEuro', () => {
  it('formata em euros com duas casas decimais', () => {
    expect(formatEuro(10)).toBe('10,00 €');
    expect(formatEuro(3.34)).toBe('3,34 €');
    expect(formatEuro(0.5)).toBe('0,50 €');
  });
});