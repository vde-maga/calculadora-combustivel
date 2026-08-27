export function parseDecimal(raw: string): number | null {
  const trimmed = raw.trim();

  if (trimmed === '') {
    return null;
  }

  const normalized = trimmed.replace(',', '.');

  if (!/^\d+(\.\d+)?$/.test(normalized)) {
    return null;
  }

  const value = Number(normalized);

  if (!Number.isFinite(value)) {
    return null;
  }

  return value;
}

export function parseInteger(raw: string): number | null {
  const trimmed = raw.trim();

  if (!/^\d+$/.test(trimmed)) {
    return null;
  }

  const value = Number(trimmed);

  if (!Number.isSafeInteger(value)) {
    return null;
  }

  return value;
}

export function parsePercent(raw: string): number | null {
  const value = parseInteger(raw);

  if (value === null) {
    return null;
  }

  if (value < 0 || value > 100) {
    return null;
  }

  return value;
}