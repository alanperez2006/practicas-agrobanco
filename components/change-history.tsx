import { useState } from 'react';
import { dateFormat, normalize, readableDate } from '../lib/vacancies';
import type { VacancySnapshot } from '../lib/vacancies';

const historyStep = 6;

function eventTone(label: string) {
  const key = normalize(label);
  if (key.includes('requisito')) return 'medium';
  if (key.includes('cierre')) return 'low';
  if (/reapert|nuev|publicac/.test(key)) return 'high';
  return 'review';
}

function DateTile({ value }: { value?: string }) {
  const label = readableDate(value);
  if (!label) return <span className="agro-event-date agro-event-date-unknown">Fecha por confirmar</span>;

  const parts = dateFormat.formatToParts(new Date(value + 'T12:00:00Z'));
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value;

  return (
    <time className="agro-event-date" dateTime={value} aria-label={label}>
      <span className="agro-event-day" aria-hidden="true">{part('day')}</span>
      <span className="agro-event-month" aria-hidden="true">{part('month')} {part('year')}</span>
    </time>
  );
}

export function ChangeHistory({ snapshot, failed }: { snapshot: VacancySnapshot | null; failed: boolean }) {
  const [limit, setLimit] = useState(historyStep);
  const history = snapshot?.history ?? [];
  const total = Math.max(Number.isInteger(snapshot?.historyCount) ? snapshot?.historyCount ?? 0 : 0, history.length);
  const visible = history.slice(0, limit);
  const complete = total > 0 && visible.length === total;

  let summary = '';
  if (failed) summary = 'El historial estará disponible cuando se carguen los avisos.';
  else if (snapshot && !total) summary = 'Todavía no hay movimientos registrados.';
  else if (complete) summary = total === 1 ? '1 movimiento registrado' : total + ' movimientos registrados';
  else if (total) summary = visible.length + ' de ' + total + ' movimientos' + (history.length < total ? ' disponibles' : '');

  return (
    <section className="agro-history" id="agro-history" aria-labelledby="agro-history-heading">
      <header className="agro-history-header">
        <span className="agro-engraving" aria-hidden="true" />
        <div>
          <h2 id="agro-history-heading"><span className="agro-book-icon" aria-hidden="true" />Historial de cambios</h2>
          <p>Publicaciones, cambios de requisitos y cierres confirmados.</p>
        </div>
      </header>
      <p className={complete ? 'agro-history-summary agro-sr-only' : 'agro-history-summary'} role="status">{summary}</p>
      <ol className="agro-timeline" hidden={visible.length === 0}>
        {visible.map((event, index) => {
          const label = event.change || 'Actualización';
          const Tag = event.title ? 'span' : 'h3';
          return (
            <li className="agro-event" key={index}>
              <DateTile value={event.date} />
              <div className="agro-event-content">
                <Tag className="agro-event-tag" data-tone={eventTone(label)}>{label}</Tag>
                {event.title && <h3 className="agro-event-title">{event.title}</h3>}
                {event.detail && <p className="agro-event-detail">{event.detail}</p>}
              </div>
            </li>
          );
        })}
      </ol>
      <button type="button" className="agro-more" hidden={history.length <= limit} onClick={() => setLimit(limit + historyStep)}>
        Mostrar más movimientos
      </button>
    </section>
  );
}
