import './styles.css';
import { parseDecimal, parseInteger, parsePercent } from './domain/parse';
import { split, type SplitMode } from './domain/split';
import { resultLines } from './ui/result-view';

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);

  if (!element) {
    throw new Error(`Elemento não encontrado: ${id}`);
  }

  return element as T;
}

const form = byId<HTMLFormElement>('form');
const totalInput = byId<HTMLInputElement>('total');
const peopleInput = byId<HTMLInputElement>('people');
const percentInput = byId<HTMLInputElement>('driver-percent');
const percentField = byId<HTMLDivElement>('percent-field');
const errorSection = byId<HTMLElement>('error');
const resultSection = byId<HTMLElement>('result');

function selectedMode(): SplitMode {
  const checked = document.querySelector<HTMLInputElement>('input[name="mode"]:checked');
  const value = checked?.value;

  if (value === 'equal' || value === 'driver_free' || value === 'driver_percent') {
    return value;
  }

  return 'equal';
}

function updatePercentVisibility(): void {
  percentField.hidden = selectedMode() !== 'driver_percent';
}

function showError(message: string): void {
  errorSection.textContent = message;
  errorSection.hidden = false;

  resultSection.hidden = true;
  resultSection.replaceChildren();
}

function showLines(lines: string[]): void {
  errorSection.hidden = true;

  resultSection.hidden = false;
  resultSection.replaceChildren(
    ...lines.map((line) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = line;
      return paragraph;
    }),
  );
}

function calculate(): void {
  const total = parseDecimal(totalInput.value);

  if (total === null) {
    showError('Indica um valor válido em euros, por exemplo 40,00.');
    return;
  }

  const peopleCount = parseInteger(peopleInput.value);

  if (peopleCount === null) {
    showError('Indica o número de pessoas no carro, incluindo o condutor.');
    return;
  }

  const mode = selectedMode();
  let driverPercent: number | undefined;

  if (mode === 'driver_percent') {
    const parsedPercent = parsePercent(percentInput.value);

    if (parsedPercent === null) {
      showError('A percentagem do condutor deve ser um número inteiro entre 0 e 100.');
      return;
    }

    driverPercent = parsedPercent;
  }

  try {
    const result = split({
      total,
      peopleCount,
      mode,
      driverPercent,
    });

    showLines(resultLines(result));
  } catch (error) {
    showError(error instanceof Error ? error.message : 'Ocorreu um erro inesperado.');
  }
}

for (const input of document.querySelectorAll<HTMLInputElement>('input[name="mode"]')) {
  input.addEventListener('change', updatePercentVisibility);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  calculate();
});

updatePercentVisibility();