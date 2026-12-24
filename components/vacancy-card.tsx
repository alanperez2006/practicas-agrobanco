import { AreaMark } from './area-mark';
import { affinityLevels } from '../lib/careers';
import type { Affinity, CareerDetails } from '../lib/careers';
import { normalize, practiceNames, readableDate, sourceLink } from '../lib/vacancies';
import type { RecentChange, Vacancy, ViewStatus } from '../lib/vacancies';

const vacancyThemes = [
  { icon: 'data', title: /inteligencia de negocios|ciencia de datos|analitica|analisis de datos|business intelligence/ },
  { icon: 'infrastructure', title: /infraestructura|arquitectura|construccion/ },
  { icon: 'finance', title: /finanzas|contabilidad|tesoreria|cobranzas|recuperaciones/ },
  { icon: 'logistics', title: /logistica|almacen|abastecimiento/ },
  { icon: 'legal', title: /\blegal\b|derecho|juridic/ },
];

function VacancyFacts({ row, careers, career, affinity }: {
  row: Vacancy;
  careers: CareerDetails;
  career: string;
  affinity: Affinity | '';
}) {
  const facts = [
    ['Formación', row.education],
    ['Distrito', row.location],
    ['Modalidad', row.workMode],
  ].filter(([, value]) => Boolean(value));
  const showCareers = careers.labels.size > 0 || careers.related;

  if (!facts.length && !showCareers) return null;

  return (
    <dl className="agro-job-facts">
      {facts.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
      {showCareers && (
        <div className="agro-job-careers">
          <dt>Carreras</dt>
          <dd>
            {careers.labels.size > 0 && (
              <ul className="agro-career-list">
                {[...careers.labels].map(([key, label]) => (
                  <li key={key} data-matched={key === career ? '' : undefined}>{label}</li>
                ))}
              </ul>
            )}
            {affinity === 'medium' ? (
              <p className="agro-related-careers">Área relacionada. Confirma con Agrobanco si acepta tu carrera como afín.</p>
            ) : careers.related && (
              <p className="agro-related-careers">Carreras afines por confirmar</p>
            )}
          </dd>
        </div>
      )}
    </dl>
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

function RequirementList({ raw }: { raw: string }) {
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

  if (!points.length) return null;

  return (
    <ul className="agro-requirement-list">
      {points.map(({ heading, text }, index) => (
        <li key={index}>
          {heading && <strong className="agro-requirement-label">{heading}</strong>}
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

interface VacancyCardProps {
  row: Vacancy;
  careers: CareerDetails;
  career: string;
  affinity: Affinity | '';
  recent?: RecentChange;
  view: ViewStatus;
  favorite: boolean;
  onFavorite: () => void;
}

export function VacancyCard({
  row, careers, career, affinity, recent, view, favorite, onFavorite,
}: VacancyCardProps) {
  const publication = readableDate(row.published);
  const href = sourceLink(row.url);
  const title = normalize(row.title);
  const label = row.title.replace(/^Practicante(?:\s+(?:Pre\s*-?\s*profesional|Profesional))?\s+de\s+/i, '');
  const icon = vacancyThemes.find((theme) => theme.title.test(title))?.icon ?? 'general';
  const practice = row.practiceType ? practiceNames[row.practiceType].toLowerCase() : '';

  return (
    <article className="agro-card" data-fit={affinity || undefined}>
      <div className="agro-card-main">
        <div className="agro-card-heading">
          <h3 aria-label={row.title}>{label}</h3>
          <AreaMark icon={icon} />
        </div>
        <div className="agro-card-meta">
          {practice && (
            <span className="agro-practice">
              <svg viewBox="0 0 30 22" width="28" height="21" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" fill="none" aria-hidden="true">
                <path d="m1 7 14-5 14 5-14 5z M6 9v8q9 5 18 0V9 M28 7v8" />
              </svg>
              Práctica {practice}
            </span>
          )}
          {affinity && <span className="agro-fit" data-tone={affinity}><span className="agro-sr-only">Afinidad </span>{affinityLevels[affinity].label}</span>}
          {recent && <span className="agro-fit" data-tone="high">{recent.label}</span>}
          {(view === 'saved' || row.status === 'closed') && (
            <span className="agro-fit" data-tone="low">{row.status === 'open' ? 'Disponible' : 'Cerrada'}</span>
          )}
        </div>
        {row.deadline && row.status === 'open' && <VacancyDates row={row} />}
      </div>
      <div className="agro-card-footer">
        <details className="agro-detail agro-requirement-details">
          <summary>
            <span className="agro-when-closed">{row.requirements ? 'Ver requisitos' : 'Ver detalles'}</span>
            <span className="agro-when-open">{row.requirements ? 'Ocultar requisitos' : 'Ocultar detalles'}</span>
          </summary>
          <div className="agro-requirements">
            {label !== row.title && <p className="agro-original-title">{row.title}</p>}
            {publication && <p className="agro-published">Publicada <time dateTime={row.published}>{publication}</time></p>}
            {row.summary && <p className="agro-card-summary">{row.summary}</p>}
            <VacancyFacts row={row} careers={careers} career={career} affinity={affinity} />
            {(row.status === 'closed' || !row.deadline) && <VacancyDates row={row} />}
            {recent?.detail && (
              <details className="agro-recent-detail">
                <summary>Ver qué cambió</summary>
                <p>{recent.detail}</p>
              </details>
            )}
            {row.requirements && <RequirementList raw={row.requirements} />}
            {href && (
              <a className="agro-job-link" href={href} target="_blank" rel="noopener noreferrer">
                Ver aviso en Bumeran <span className="agro-outbound-icon" aria-hidden="true" />
              </a>
            )}
          </div>
        </details>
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
