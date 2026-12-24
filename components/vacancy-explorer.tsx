'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { affinityFor, affinityLevels, indexCareers } from '../lib/careers';
import type { Affinity } from '../lib/careers';
import { currentChanges, fetchVacancies, normalize, readableDate, vacancyId } from '../lib/vacancies';
import type { VacancySnapshot, ViewStatus } from '../lib/vacancies';
import { ChangeHistory } from './change-history';
import { ExplorerLanding } from './explorer-landing';
import { VacancyCard } from './vacancy-card';

const initialCareer = 'ingenieria de sistemas';
const favoriteStorage = 'agrobanco-vacantes-favoritas-v1';
const views: { value: ViewStatus; label: string }[] = [
  { value: 'open', label: 'Disponibles' },
  { value: 'closed', label: 'Cerradas' },
  { value: 'saved', label: 'Favoritas' },
];

type SortOrder = 'affinity' | 'recent' | 'oldest';

function readFavorites(): Set<string> {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(favoriteStorage) ?? '[]');
    return new Set(Array.isArray(stored) ? stored.filter((key): key is string => typeof key === 'string') : []);
  } catch {
    return new Set();
  }
}

function resultLabel(view: ViewStatus, count: number) {
  if (view === 'saved') return count === 1 ? '1 favorita' : count + ' favoritas';
  const status = view === 'open' ? 'disponible' : 'cerrado';
  return count === 1 ? '1 aviso ' + status : count + ' avisos ' + status + 's';
}

export function VacancyExplorer() {
  const [snapshot, setSnapshot] = useState<VacancySnapshot | null>(null);
  const [failed, setFailed] = useState(false);
  const [view, setView] = useState<ViewStatus>('open');
  const [search, setSearch] = useState('');
  const [selectedCareer, setCareer] = useState(initialCareer);
  const [practice, setPractice] = useState('');
  const [affinity, setAffinity] = useState<Affinity | ''>('');
  const [sort, setSort] = useState<SortOrder>('affinity');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set());
  const favoritesButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setFavorites(readFavorites());
    const controller = new AbortController();
    fetchVacancies(controller.signal).then(setSnapshot).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => controller.abort();
  }, []);

  const careerIndex = useMemo(() => indexCareers(snapshot?.rows ?? []), [snapshot]);
  const career = careerIndex.options.some(([key]) => key === selectedCareer) ? selectedCareer : '';
  const currentSort = !career && sort === 'affinity' ? 'recent' : sort;
  const filterCount = Number(Boolean(practice)) + Number(currentSort !== (career ? 'affinity' : 'recent'));
  const recentChanges = useMemo(() => snapshot ? currentChanges(snapshot) : null, [snapshot]);
  const openCount = snapshot?.rows.filter((row) => row.status === 'open').length;
  const tokens = normalize(search).split(/\s+/).filter(Boolean);
  const shown = careerIndex.entries.filter(({ row, careers }) => {
    const matchesView = view === 'saved' ? favorites.has(vacancyId(row)) : row.status === view;
    const matchesPractice = !practice || row.practiceType === practice || row.practiceType === 'both';
    if (!matchesView || !matchesPractice) return false;

    const searchable = normalize([
      row.title, row.summary, row.requirements, row.education, row.location,
      row.workMode, ...careers.labels.values(),
    ].join(' '));
    return tokens.every((token) => searchable.includes(token));
  }).map((entry) => ({ ...entry, fit: affinityFor(career, entry.careers) }))
    .filter(({ fit }) => !affinity || fit === affinity)
    .sort((a, b) => {
      if (currentSort === 'affinity' && a.fit && b.fit && a.fit !== b.fit) {
        return affinityLevels[b.fit].rank - affinityLevels[a.fit].rank;
      }

      const left = a.row.published;
      const right = b.row.published;
      if (!left || !right) return Number(Boolean(right)) - Number(Boolean(left));
      return currentSort === 'oldest' ? left.localeCompare(right) : right.localeCompare(left);
    });

  function selectCareer(value: string) {
    setCareer(value);
    setAffinity('');
    setSort(value ? 'affinity' : 'recent');
  }

  function toggleFavorite(id: string) {
    const next = new Set(favorites);
    if (next.has(id)) next.delete(id);
    else next.add(id);

    setFavorites(next);
    try {
      window.localStorage.setItem(favoriteStorage, JSON.stringify([...next]));
    } catch {
      // The current view still works when browser storage is unavailable.
    }
    if (view === 'saved') favoritesButton.current?.focus();
  }

  const emptyMessage = view === 'saved' && !favorites.size
    ? 'Todavía no tienes vacantes favoritas.'
    : 'No hay avisos con estos filtros.';
  const results = failed ? 'No se pudieron cargar los avisos. Vuelve a cargar la página.'
    : snapshot ? resultLabel(view, shown.length) : 'Cargando avisos…';

  return (
    <>
      <ExplorerLanding
        openCount={openCount}
        reviewed={snapshot ? readableDate(snapshot.reviewed) || 'Sin confirmar' : '—'}
      />
      <section className="agro-content agro-shell" aria-label="Registro de vacantes">
        <div className="agro-explorer" id="agro-explorer">
          <header className="agro-header">
            <h2>Explorar vacantes</h2>
          </header>
          <div className="agro-controls">
            <span className="agro-engraving agro-filter-branch" aria-hidden="true" />
            <div className="agro-switch" aria-label="Vista de vacantes" role="group">
              {views.map(({ value, label }) => (
                <button
                  key={value}
                  ref={value === 'saved' ? favoritesButton : undefined}
                  type="button"
                  aria-pressed={view === value}
                  onClick={() => setView(value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="agro-filter-fields">
              <label className="agro-field agro-search">
                <span className="agro-sr-only">Buscar vacantes</span>
                <span className="agro-search-icon" aria-hidden="true" />
                <input type="search" placeholder="Buscar vacantes" autoComplete="off" value={search} onChange={(event) => setSearch(event.target.value)} />
              </label>
              <label className="agro-field agro-career">
                <span>Carrera</span>
                <select value={career} onChange={(event) => selectCareer(event.target.value)}>
                  <option value="">Todas las carreras</option>
                  {careerIndex.options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <button
                type="button"
                className="agro-filter-button"
                aria-expanded={filtersOpen}
                aria-controls="agro-extra-filters"
                onClick={() => setFiltersOpen(!filtersOpen)}
              >
                <span className="agro-filter-icon" aria-hidden="true" /> Filtros{filterCount > 0 ? ` (${filterCount})` : ''}
              </button>
              <div className="agro-extra-filters" id="agro-extra-filters" data-open={filtersOpen}>
                <label className="agro-field">
                  <span>Tipo de práctica</span>
                  <select value={practice} onChange={(event) => setPractice(event.target.value)}>
                    <option value="">Todos los tipos</option>
                    <option value="pre">Preprofesional</option>
                    <option value="pro">Profesional</option>
                  </select>
                </label>
                <label className="agro-field">
                  <span>Ordenar por</span>
                  <select value={currentSort} onChange={(event) => setSort(event.target.value as SortOrder)}>
                    <option value="affinity" hidden={!career} disabled={!career}>Mayor afinidad</option>
                    <option value="recent">Más recientes</option>
                    <option value="oldest">Más antiguas</option>
                  </select>
                </label>
              </div>
              <div className="agro-affinity-buttons" aria-label="Filtrar por afinidad" role="group" hidden={!career}>
                {(Object.keys(affinityLevels) as Affinity[]).map((level) => (
                  <button
                    key={level}
                    type="button"
                    data-level={level}
                    aria-pressed={affinity === level}
                    onClick={() => setAffinity(affinity === level ? '' : level)}
                  >
                    {affinityLevels[level].label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="agro-results" role="status" data-redundant={view === 'open' && shown.length === openCount}>
            {results}
          </p>
          <div className="agro-cards">
            {shown.map(({ row, careers, fit }) => {
              const id = vacancyId(row);
              return (
                <VacancyCard
                  key={id}
                  row={row}
                  careers={careers}
                  career={career}
                  affinity={fit}
                  recent={recentChanges?.get(id)}
                  view={view}
                  favorite={favorites.has(id)}
                  onFavorite={() => toggleFavorite(id)}
                />
              );
            })}
            {snapshot && !shown.length && <p className="agro-empty">{emptyMessage}</p>}
          </div>
        </div>
        <ChangeHistory snapshot={snapshot} failed={failed} />
        <footer className="agro-directory">
          {snapshot && <span>{careerIndex.availableCount} carreras mencionadas en los avisos disponibles</span>}
          <a className="agro-source" href="https://www.bumeran.com.pe/perfiles/empresa_banco-agropecuario_2226740.html" target="_blank" rel="noopener noreferrer">
            Perfil en Bumeran <span className="agro-outbound-icon" aria-hidden="true" />
          </a>
        </footer>
      </section>
    </>
  );
}
