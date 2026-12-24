export type PracticeType = 'pre' | 'pro' | 'both';
export type VacancyStatus = 'open' | 'closed';
export type ViewStatus = VacancyStatus | 'saved';

export interface Vacancy {
  title: string;
  url: string;
  requirements: string;
  status: VacancyStatus;
  published?: string;
  summary?: string;
  fit?: string;
  reason?: string;
  evidence?: string;
  practiceType?: PracticeType | '';
  education?: string;
  location?: string;
  workMode?: string;
  deadline?: string;
  careers?: string[];
  acceptsRelatedCareers?: boolean;
}

export interface HistoryEvent {
  change: string;
  date?: string;
  title?: string;
  detail?: string;
  jobId?: string;
}

export interface VacancySnapshot {
  version: 1;
  reviewed: string;
  rows: Vacancy[];
  history: HistoryEvent[];
  historyCount?: number;
}

export const practiceNames: Record<PracticeType, string> = {
  pre: 'Preprofesional',
  pro: 'Profesional',
  both: 'Preprofesional o profesional',
};

export const dateFormat = new Intl.DateTimeFormat('es-PE', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

const limaCalendar = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit',
});

const isoDate = /^\d{4}-\d{2}-\d{2}$/;

export function readableDate(value?: string) {
  if (!value || !isoDate.test(value)) return '';
  const date = new Date(value + 'T12:00:00Z');
  return Number.isNaN(date.getTime()) ? '' : dateFormat.format(date);
}

export function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export function sourceLink(link: unknown) {
  if (typeof link !== 'string') return '';
  try {
    const parsed = new URL(link);
    if (parsed.protocol === 'https:'
      && ['www.bumeran.com.pe', 'bumeran.com.pe'].includes(parsed.hostname)
      && !parsed.username && !parsed.password
      && parsed.pathname.startsWith('/empleos/')) {
      return parsed.href;
    }
  } catch {
    return '';
  }
  return '';
}

export function vacancyId(row: Vacancy) {
  const path = new URL(row.url).pathname;
  return path.match(/-(\d+)\.html$/)?.[1] || path;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function optionalStrings(value: Record<string, unknown>, fields: string[]) {
  return fields.every((field) => value[field] === undefined || typeof value[field] === 'string');
}

function isVacancy(value: unknown): value is Vacancy {
  return isRecord(value)
    && typeof value.title === 'string' && Boolean(sourceLink(value.url))
    && typeof value.requirements === 'string'
    && (value.status === 'open' || value.status === 'closed')
    && optionalStrings(value, ['published', 'summary', 'fit', 'reason', 'evidence',
      'education', 'location', 'workMode', 'deadline'])
    && (value.practiceType === undefined || value.practiceType === '' || value.practiceType === 'pre'
      || value.practiceType === 'pro' || value.practiceType === 'both')
    && (value.careers === undefined || (Array.isArray(value.careers)
      && value.careers.every((name) => typeof name === 'string')))
    && (value.acceptsRelatedCareers === undefined || typeof value.acceptsRelatedCareers === 'boolean');
}

function isHistoryEvent(value: unknown): value is HistoryEvent {
  return isRecord(value) && typeof value.change === 'string'
    && optionalStrings(value, ['date', 'title', 'detail', 'jobId']);
}

export async function fetchVacancies(signal: AbortSignal): Promise<VacancySnapshot> {
  const response = await fetch('/datos.json', { cache: 'no-cache', signal });
  if (!response.ok) throw new Error('No se pudo leer el registro');

  const data: unknown = await response.json();
  if (!isRecord(data) || data.version !== 1 || typeof data.reviewed !== 'string'
    || !Array.isArray(data.rows) || !data.rows.every(isVacancy)
    || !Array.isArray(data.history) || !data.history.every(isHistoryEvent)) {
    throw new Error('Formato de registro no compatible');
  }

  return {
    version: 1,
    reviewed: data.reviewed,
    rows: data.rows,
    history: data.history,
    historyCount: typeof data.historyCount === 'number' ? data.historyCount : undefined,
  };
}

export interface VacancyChanges {
  recentLabel?: 'Nueva' | 'Actualizada';
  events: HistoryEvent[];
}

function movementType(change: string) {
  const value = normalize(change);
  if (/cierre|cerrad/.test(value)) return 'closed';
  if (/reapert|reabiert|actualiz|cambi|modific|requisit|funcion|postulacion/.test(value)) return 'update';
  if (/nueva|nuevo|^publicacion/.test(value)) return 'new';
}

// El plazo de siete días solo afecta a las etiquetas. La ficha conserva todos
// los movimientos disponibles del aviso, aunque ya no se considere reciente.
export function indexChanges(snapshot: VacancySnapshot, now = new Date()) {
  const byId = new Map<string, VacancyChanges>();
  const byTitle = new Map<string, string>();
  const rows = new Map<string, Vacancy>();
  for (const row of snapshot.rows) {
    const id = vacancyId(row);
    rows.set(id, row);
    const title = normalize(row.title);
    byTitle.set(title, byTitle.has(title) ? '' : id);
  }

  const today = Date.parse(limaCalendar.format(now) + 'T00:00:00Z');
  const events = [...snapshot.history].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
  for (const event of events) {
    const id = event.jobId || byTitle.get(normalize(event.title ?? ''));
    if (!id || !rows.has(id)) continue;
    const type = movementType(event.change);
    if (!type && !event.detail?.trim()) continue;

    const group: VacancyChanges = byId.get(id) ?? { events: [] };
    group.events.push(event);
    byId.set(id, group);
    if (group.recentLabel || !event.date || !isoDate.test(event.date)) continue;
    const elapsed = (today - Date.parse(event.date + 'T00:00:00Z')) / 86_400_000;
    if (elapsed >= 0 && elapsed < 7) {
      if (type === 'new') group.recentLabel = 'Nueva';
      if (type === 'update') group.recentLabel = 'Actualizada';
    }
  }

  // Cuando coinciden un alta y un cierre, contextualiza la nueva publicación
  // sin mezclar en ella los requisitos ni los demás cambios del aviso anterior.
  for (const [id, group] of byId) {
    const row = rows.get(id);
    const published = row?.published;
    const added = group.events.find(e => e.jobId === id && movementType(e.change) === 'new');
    const title = normalize(added?.title ?? '');
    if (!added?.date || !published || !title || normalize(row.title) !== title) continue;
    const closures = events.filter(e => {
      const previous = e.jobId && rows.get(e.jobId);
      return previous && e.jobId !== id && e.date === added.date && movementType(e.change) === 'closed'
        && previous.published && previous.published < published
        && normalize(previous.title) === title && normalize(e.title ?? '') === title;
    });
    if (closures.length === 1) {
      group.events.splice(group.events.indexOf(added) + 1, 0, {
        ...closures[0], change: 'Cierre del aviso anterior',
      });
    }
  }
  return byId;
}
