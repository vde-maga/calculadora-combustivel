import { describe, expect, it } from 'vitest';
import { parseDecimal, parseInteger, parsePercent } from '../../src/domain/parse';

describe('parseDecimal', () => {
  it('aceita vírgula e ponto', () => {
    expect(parseDecimal('40,5')).toBe(40.5);
    expect(parseDecimal('40.5')).toBe(40.5);
    expect(parseDecimal('40,50')).toBe(40.5);
    expect(parseDecimal('40.50')).toBe(40.5);
  });

  it('aceita inteiros', () => {
    expect(parseDecimal('40')).toBe(40);
    expect(parseDecimal('0')).toBe(0);
  });

  it('remove espaços', () => {
    expect(parseDecimal(' 40,5 ')).toBe(40.5);
  });

  it('rejeita valores inválidos', () => {
    expect(parseDecimal('')).toBeNull();
    expect(parseDecimal('abc')).toBeNull();
    expect(parseDecimal('-10')).toBeNull();
    expect(parseDecimal('10,')).toBeNull();
    expect(parseDecimal('10.5.5')).toBeNull();
  });
});

describe('parseInteger', () => {
  it('aceita inteiros positivos', () => {
    expect(parseInteger('4')).toBe(4);
    expect(parseInteger('1')).toBe(1);
  });

  it('rejeita valores inválidos', () => {
    expect(parseInteger('')).toBeNull();
    expect(parseInteger('4.5')).toBeNull();
    expect(parseInteger('-4')).toBeNull();
    expect(parseInteger('abc')).toBeNull();
  });
});

describe('parsePercent', () => {
  it('aceita valores entre 0 e 100', () => {
    expect(parsePercent('0')).toBe(0);
    expect(parsePercent('50')).toBe(50);
    expect(parsePercent('100')).toBe(100);
  });

  it('rejeita valores fora do intervalo', () => {
    expect(parsePercent('-1')).toBeNull();
    expect(parsePercent('101')).toBeNull();
  });

  it('rejeita valores não inteiros', () => {
    expect(parsePercent('10,5')).toBeNull();
    expect(parsePercent('10.5')).toBeNull();
  });
});