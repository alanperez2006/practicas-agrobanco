import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { normalize } from '../lib/vacancies';

interface CareerPickerProps {
  options: [string, string][];
  value: string;
  onSelect: (value: string) => void;
}

const all: [string, string] = ['', 'Todas las carreras'];

export function CareerPicker({ options, value, onSelect }: CareerPickerProps) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const current = options.find(([key]) => key === value);
  // Dejar el acceso general y la selección a la vista, incluso con muchas carreras.
  const entries = current ? [all, current, ...options.filter(option => option !== current)] : [all, ...options];
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const matches = entries.filter(([, label]) => terms.every(term => normalize(label).includes(term)));

  function show() {
    setQuery('');
    setActive(current ? 1 : 0);
    setOpen(true);
  }

  useLayoutEffect(() => {
    const dialog = panel.current;
    const button = trigger.current;
    if (!open || !dialog || !button) return;

    // Anclar el menú al campo. En un teléfono, dejar sitio al teclado virtual.
    const viewport = window.visualViewport;
    const place = () => {
      const rect = button.getBoundingClientRect();
      const top = viewport?.offsetTop ?? 0;
      const bottom = top + (viewport?.height ?? window.innerHeight);
      const mobile = window.matchMedia('(max-width: 650px)').matches;
      const above = rect.top - top;
      const below = bottom - rect.bottom;
      const centered = mobile || Math.max(above, below) < 290;
      const upwards = !centered && below < 380 && above > below;
      dialog.style.maxHeight = Math.max(0, (centered ? bottom - top : upwards ? above : below) - 20) + 'px';
      dialog.style.left = centered ? '50%' : Math.max(10, Math.min(rect.left, window.innerWidth - dialog.offsetWidth - 10)) + 'px';
      const height = dialog.offsetHeight;
      dialog.style.top = (centered ? (top + bottom - height) / 2 : upwards ? rect.top - height - 7 : rect.bottom + 7) + 'px';
      dialog.style.transform = centered ? 'translateX(-50%)' : 'none';
    };

    dialog.showModal();
    if (list.current) list.current.scrollTop = 0;
    place();
    if (window.matchMedia('(pointer: fine)').matches) input.current?.focus({ preventScroll: true });
    window.addEventListener('resize', place);
    viewport?.addEventListener('resize', place);
    viewport?.addEventListener('scroll', place);
    return () => {
      window.removeEventListener('resize', place);
      viewport?.removeEventListener('resize', place);
      viewport?.removeEventListener('scroll', place);
    };
  }, [open]);

  useLayoutEffect(() => {
    const menu = list.current;
    if (!open || !menu) return;
    if (active === 0) menu.scrollTop = 0;
    else menu.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [active, open, query]);

  function choose(key: string) {
    panel.current?.close();
    if (key !== value) onSelect(key);
  }

  function navigate(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !matches.length) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      choose(matches[active][0]);
      return;
    }
    if (event.key === 'ArrowDown') setActive((active + 1) % matches.length);
    else if (event.key === 'ArrowUp') setActive((active + matches.length - 1) % matches.length);
    else if (!query && event.key === 'Home') setActive(0);
    else if (!query && event.key === 'End') setActive(matches.length - 1);
    else return;
    event.preventDefault();
  }

  return (
    <div className="agro-field agro-career">
      <span id={id + '-label'}>Carrera</span>
      <button
        ref={trigger} className="agro-career-trigger" type="button"
        aria-labelledby={id + '-label ' + id + '-value'} aria-haspopup="dialog"
        aria-controls={id} aria-expanded={open} onClick={show}
        onKeyDown={event => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            show();
          }
        }}
      >
        <span id={id + '-value'}>{(current ?? all)[1]}</span>
      </button>
      <dialog
        ref={panel} id={id} aria-labelledby={id + '-title'} className="agro-career-panel"
        onClose={() => { setOpen(false); trigger.current?.focus({ preventScroll: true }); }}
        onClick={event => {
          if (event.target !== panel.current) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
              event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close();
        }}
      >
        <header>
          <span className="agro-engraving agro-sprig" aria-hidden="true" />
          <strong id={id + '-title'}>Elige tu carrera</strong>
          <button aria-label="Cerrar selector de carrera" type="button" onClick={() => panel.current?.close()}>
            <svg aria-hidden="true" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m4 4 12 12M4 16 16 4" /></svg>
          </button>
        </header>
        <div className="agro-career-search">
          <span className="agro-search-icon" aria-hidden="true" />
          <input
            ref={input} type="text" role="combobox" autoComplete="off" spellCheck={false}
            aria-label="Buscar carrera" value={query}
            placeholder={options.length > 1 ? 'Buscar entre ' + options.length + ' carreras' : 'Buscar carrera'}
            aria-controls={id + '-options'} aria-expanded={open} aria-autocomplete="list"
            aria-activedescendant={matches.length ? id + '-option-' + active : undefined}
            onChange={event => { setQuery(event.target.value); setActive(0); }}
            onKeyDown={navigate}
          />
        </div>
        <ul id={id + '-options'} role="listbox" aria-label="Carreras" ref={list}>
          {matches.map(([key, label], index) => (
            <li
              key={key} id={id + '-option-' + index} role="option"
              aria-selected={key === value} data-active={index === active}
              onMouseDown={event => event.preventDefault()}
              onClick={() => choose(key)}
            >
              {label}
              {key === value && (
                <svg aria-hidden="true" viewBox="0 0 20 20" stroke="currentColor" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 10 4.5 4.5L17 5" />
                </svg>
              )}
            </li>
          ))}
        </ul>
        {!matches.length && <p role="status">No se encontraron carreras. Prueba con otro término.</p>}
      </dialog>
    </div>
  );
}
