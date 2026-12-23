import { normalize } from './vacancies';
import type { Vacancy } from './vacancies';

const careerOrder = new Intl.Collator('es-PE');
const careerGroups = [
  ['ingenieria de sistemas', 'ingenieria de sistemas de informacion', 'ingenieria informatica',
    'ingenieria de software', 'ciencia de datos', 'estadistica'],
  ['economia', 'ingenieria economica', 'estadistica', 'finanzas', 'contabilidad'],
  ['administracion', 'negocios', 'contabilidad', 'ingenieria industrial', 'gestion empresarial', 'logistica'],
  ['arquitectura', 'ingenieria civil', 'construccion'],
];

const careerAliases = new Map([
  ['sistemas', 'Ingeniería de Sistemas'],
  ['ingenieria en sistemas', 'Ingeniería de Sistemas'],
  ['ingenieria de sistemas', 'Ingeniería de Sistemas'],
  ['informatica', 'Ingeniería Informática'],
  ['ingenieria informatica', 'Ingeniería Informática'],
  ['software', 'Ingeniería de Software'],
  ['ingenieria de software', 'Ingeniería de Software'],
]);

export const affinityLevels = {
  high: { label: 'Alta', rank: 3 },
  medium: { label: 'Media', rank: 2 },
  low: { label: 'Baja', rank: 1 },
};

export type Affinity = keyof typeof affinityLevels;

function cleanCareer(value: string) {
  const label = value.trim().replace(/^Ing\.\s+/i, 'Ingeniería ').replace(/\s+/g, ' ');
  return careerAliases.get(normalize(label)) ?? label;
}

function trainingFromRequirements(requirements: string) {
  const lines = requirements.split(/\n+/).map((line) => line.trim()).filter(Boolean);
  const formationPattern = /^(?:formaci[oó]n|carreras?)\s*[·:]\s*/i;
  const formation = lines.find((line) => formationPattern.test(line));
  const text = (formation ?? lines[0] ?? '').replace(formationPattern, '')
    .replace(/\bIng\.\s+/gi, 'Ingeniería ');
  const degrees = text.match(/^(?:(?:estudiantes?\s+de\s+)?(?:los\s+)?[úu]ltimos ciclos|egresad[oa]s?(?:\s+o\s+bachiller(?:es)?)?|bachiller(?:es)?)\s+de\s+(?:las?\s+carreras?\s+de\s+)?([^.;!?\n]+)/i)?.[1] ?? '';
  const related = /(?:,\s*|\s+o\s+)(?:carreras?\s+)?(?:af[ií]n(?:es)?|similar(?:es)?)$/i;

  return {
    names: degrees.replace(related, '').split(','),
    related: related.test(degrees),
  };
}

export interface CareerDetails {
  labels: Map<string, string>;
  related: boolean;
}

function readCareers(row: Vacancy): CareerDetails {
  const legacy = trainingFromRequirements(row.requirements);
  const labels = new Map<string, string>();
  for (const name of row.careers ?? legacy.names) {
    const label = cleanCareer(name);
    if (label) labels.set(normalize(label), label);
  }
  return { labels, related: row.acceptsRelatedCareers ?? legacy.related };
}

export function indexCareers(rows: Vacancy[]) {
  const all = new Map<string, string>();
  const available = new Set<string>();
  const entries = rows.map((row) => {
    const entry = readCareers(row);
    for (const [key, label] of entry.labels) {
      if (!all.has(key)) all.set(key, label);
      if (row.status === 'open') available.add(key);
    }
    return { row, careers: entry };
  });
  return {
    entries,
    options: [...all].sort((a, b) => careerOrder.compare(a[1], b[1])),
    availableCount: available.size,
  };
}

export function affinityFor(career: string, details: CareerDetails): Affinity | '' {
  if (!career) return '';
  if (details.labels.has(career)) return 'high';
  const sharesGroup = details.related && careerGroups.some((group) =>
    group.includes(career) && group.some((key) => details.labels.has(key)),
  );
  return sharesGroup ? 'medium' : 'low';
}
