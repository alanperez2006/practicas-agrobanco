import { AreaMark, type AreaIcon } from './area-mark';
import { BumeranLink } from './bumeran-link';
import { affinityLevels, type Affinity, type CareerDetails } from '../lib/careers';
import { normalize, practiceNames, readableDate, sourceLink } from '../lib/vacancies';
import type { VacancyChanges, Vacancy, ViewStatus } from '../lib/vacancies';

const vacancyThemes: { icon: AreaIcon; title: RegExp }[] = [
  { icon: 'data', title: /inteligencia de negocios|ciencia de datos|analitica|analisis de datos|business intelligence/ },
  { icon: 'risk', title: /riesgo|portafolio|seguridad|auditoria/ },
  { icon: 'desk', title: /mesa de partes|tramite documentario/ },
  { icon: 'contracts', title: /contratacion|arrendamiento/ },
  { icon: 'expenses', title: /viaticos/ },
  { icon: 'fleet', title: /flota|transporte/ },
  { icon: 'marketing', title: /marketing|comunicacion|publicidad/ },
  { icon: 'collections', title: /cobranzas|recuperaciones|cartera judicial/ },
  { icon: 'insurance', title: /seguros/ },
  { icon: 'infrastructure', title: /infraestructura|arquitectura|construccion/ },
  { icon: 'finance', title: /finanzas|contabilidad|tesoreria/ },
  { icon: 'logistics', title: /logistica|almacen|abastecimiento/ },
  { icon: 'legal', title: /\blegal\b|derecho|juridic/ },
];

function VacancyHeading({ title }: { title: string }) {
  const area = title.replace(/^Practicante(?:\s+(?:Pre\s*-?\s*profesional|Profesional))?\s+de\s+/i, '');
  const [name, ...qualifiers] = area.split(/\s*\(|\s*[–-]\s+/);
  const subject = qualifiers.map(s => s.replace(/\)$/, '').trim()).join(' · ');
  const normalized = normalize(title);
  const icon = vacancyThemes.find(theme => theme.title.test(normalized))?.icon ?? 'general';
  return (
    <div className="agro-card-heading">
      <h3 title={title} aria-label={title} data-length={name.length > 26 ? 'xl' : name.length > 24 ? 'long' : undefined}>
        {name.trim()}
        {subject && <span>{subject}</span>}
      </h3>
      <AreaMark icon={icon} />
    </div>
  );
}

function VacancyFacts({ row }: { row: Vacancy }) {
  const publication = readableDate(row.published);
  if (!publication && !row.location && !row.workMode) return null;
  return (
    <div className="agro-job-facts">
      {(row.location || row.workMode) && (
        <span>
          <svg viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M17.5 9c0 5-7.5 11.4-7.5 11.4S2.5 14 2.5 9a7.5 7.5 0 1 1 15 0Z" />
            <circle cx="10" cy="9" r="2.6" />
          </svg>
          {[row.location, row.workMode].filter(Boolean).join(' · ')}
        </span>
      )}
      {publication && (
        <span className="agro-published">
          <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <rect x="2" y="4" width="18" height="16" rx="2" />
            <path d="M6 2v5m10-5v5M2 10h18M7 14h2m4 0h2" />
          </svg>
          <span><span className="agro-date-label">Publicada </span><time dateTime={row.published}>{publication}</time></span>
        </span>
      )}
    </div>
  );
}

function VacancyDates({ row }: { row: Vacancy }) {
  const evidence = row.evidence?.trim() ?? '';
  const verified = row.status === 'closed'
    ? evidence.match(/(?:^|\s)Cierre verificado el (\d{2})\/(\d{2})\/(\d{4})\.?\s*$/i)
    : null;
  const closedDate = verified ? [verified[3], verified[2], verified[1]].join('-') : '';
  const deadline = readableDate(row.deadline);
  const closure = readableDate(closedDate);
  const note = verified && closure ? evidence.slice(0, verified.index).trim() : evidence;

  if (!deadline && !closure && !note) return null;

  return (
    <div className="agro-job-dates">
      {deadline && (
        <div className="agro-date-note">
          <span>Fecha límite para postular</span><time dateTime={row.deadline}>{deadline}</time>
        </div>
      )}
      {closure && (
        <div className="agro-date-note">
          <span>Cierre verificado</span><time dateTime={closedDate}>{closure}</time>
        </div>
      )}
      {note && <p className="agro-closure-evidence">{note}</p>}
    </div>
  );
}

interface VacancyCardProps {
  row: Vacancy;
  careers: CareerDetails;
  career: string;
  affinity: Affinity | '';
  changes?: VacancyChanges;
  view: ViewStatus;
  favorite: boolean;
  onFavorite: () => void;
}

// Los avisos anteriores abreviaban algunas carreras en el texto de formación.
function Training({ text, match }: { text: string; match?: string }) {
  if (!match) return text;
  const source = normalize(text);
  const name = normalize(match);
  const short = name.replace(/^ingenieria (?:de )?/, '');
  const term = source.includes(name) ? name : short;
  const start = source.indexOf(term);
  if (start < 0) return text;
  return <>{text.slice(0, start)}<mark title={match}>{text.slice(start, start + term.length)}</mark>{text.slice(start + term.length)}</>;
}

function RequirementList({ row, careers, career, affinity }: Pick<VacancyCardProps, 'row' | 'careers' | 'career' | 'affinity'>) {
  const raw = row.requirements;
  const lines = raw
    .replace(/([.!?])\s+(?=(?:Deseables?|Requisito(?:s)? deseable(?:s)?)\b)/gi, '$1\n')
    .split(/\n+/)
    .map((line) => line.replace(/^\s*(?:[•*–-]\s+)?/, '').trim())
    .filter(Boolean);

  const points = lines.flatMap((line) => {
    const labeled = line.match(/^([^·:]{2,40})\s*[·:]\s*(\S.*)$/);
    const optional = line.match(/^Deseables?\s+(\S.*)$/i);
    const heading = labeled?.[1].trim() || (optional ? 'Deseable' : '');
    const text = labeled?.[2] || optional?.[1] || line;
    const parts = heading ? [text] : text.split(/(?<=[.!?])\s+(?=(?:Conocimientos|Manejo|Dominio|Excel|Office|AutoCAD|Experiencia)\b)/u);
    return parts.map((part) => ({ heading, text: part }));
  });

  if (row.education && !normalize(raw).includes(normalize(row.education))) {
    points.unshift({ heading: 'Formación', text: row.education });
  }
  if (careers.labels.size && !points.some(p => /^(formacion|carreras?)$/.test(normalize(p.heading)) || /(?:ciclos|egresad[oa]) de /i.test(p.text))) {
    points.unshift({ heading: 'Carreras', text: [...careers.labels.values()].join(', ') });
  }
  if (!points.length) return null;

  return (
    <section className="agro-requirements">
      <h4>Requisitos</h4>
      <ul className="agro-requirement-list">
        {points.map(({ heading, text }, index) => (
          <li key={index}>
            {heading && <strong>{heading}</strong>}
            {index === 0 || /^(formacion|carreras?)$/.test(normalize(heading))
              ? <Training text={text} match={careers.labels.get(career)} />
              : text}
          </li>
        ))}
      </ul>
      {careers.related && affinity && affinity !== 'high' && (
        <p className="agro-related-careers">
          <span aria-hidden="true">i</span> Consulta si tu carrera se acepta como afín.
        </p>
      )}
    </section>
  );
}

function ChangeNote({ changes }: { changes: VacancyChanges }) {
  return (
    <details className="agro-change-note">
      <summary>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 11a9 9 0 1 1 2.1 7M3 5.5V11h5.5M12 7v5l3.4 2.1" />
        </svg>
        Ver qué cambió
      </summary>
      <ol>
        {changes.events.map(({ change, date, detail }, index) => (
          <li key={index}>
            <div>
              <strong>{change}</strong>
              {readableDate(date) && <time dateTime={date}>{readableDate(date)}</time>}
            </div>
            {detail && <p>{detail}</p>}
          </li>
        ))}
      </ol>
    </details>
  );
}

export function VacancyCard({
  row, careers, career, affinity, changes, view, favorite, onFavorite,
}: VacancyCardProps) {
  const href = sourceLink(row.url);
  const practice = row.practiceType ? practiceNames[row.practiceType] : '';
  const status = row.status === 'closed' ? 'Cerrada' : view === 'saved' ? 'Disponible' : changes?.recentLabel;

  return (
    <article className="agro-card" data-fit={affinity || undefined}>
      <div className="agro-card-main">
        <VacancyHeading title={row.title} />
        <div className="agro-card-meta">
          {practice && (
            <span className="agro-practice">
              <svg viewBox="0 0 30 22" width="28" height="21" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" fill="none" aria-hidden="true">
                <path d="m1 7 14-5 14 5-14 5z M6 9v8q9 5 18 0V9 M28 7v8" />
              </svg>
              <span>{row.practiceType === 'both' ? practice : 'Práctica ' + practice.toLowerCase()}</span>
            </span>
          )}
          {affinity && <span className="agro-fit" data-tone={affinity}><span className="agro-sr-only">Afinidad </span>{affinityLevels[affinity].label}</span>}
          {status && <span className="agro-fit agro-status">{status}</span>}
        </div>
      </div>
      <div className="agro-card-body">
        <VacancyFacts row={row} />
        {row.summary && <p className="agro-card-summary">{row.summary}</p>}
        <RequirementList row={row} careers={careers} career={career} affinity={affinity} />
        <VacancyDates row={row} />
        {changes && <ChangeNote changes={changes} />}
      </div>
      <div className="agro-card-footer">
        {href && <BumeranLink href={href} />}
        <button
          type="button"
          className="agro-favorite"
          aria-pressed={favorite}
          aria-label={(favorite ? 'Quitar de favoritos: ' : 'Marcar como favorito: ') + row.title}
          onClick={onFavorite}
        >
          <svg aria-hidden="true" viewBox="0 0 24 23" width="25" height="24" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" fill={favorite ? 'currentColor' : 'none'}>
            <path d="M12 21C9.3 18.4 1.5 13 1.5 7.8 1.5 1.6 9-.2 12 5.2 15-.2 22.5 1.6 22.5 7.8 22.5 13 14.7 18.4 12 21Z" />
          </svg>
          Favorito
        </button>
      </div>
    </article>
  );
}
