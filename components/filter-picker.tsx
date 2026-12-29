import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

interface FilterPickerProps<Value extends string> {
  label: string;
  options: ReadonlyArray<{ value: Value; label: string }>;
  value: Value;
  onSelect: (value: Value) => void;
}

export function FilterPicker<Value extends string>({ label, options, value, onSelect }: FilterPickerProps<Value>) {
  const id = useId();
  const field = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [opensUp, setOpensUp] = useState(false);
  const selected = Math.max(0, options.findIndex(option => option.value === value));
  const listId = id + '-options';

  useEffect(() => {
    if (!open) return;

    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !field.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  function show(button: HTMLButtonElement) {
    const rect = button.getBoundingClientRect();
    const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
    const spaceBelow = viewportHeight - rect.bottom;
    setOpensUp(spaceBelow < options.length * 48 + 20 && rect.top > spaceBelow);
    setActive(selected);
    setOpen(true);
  }

  function choose(next: Value) {
    setOpen(false);
    if (next !== value) onSelect(next);
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        show(event.currentTarget);
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        setActive(index => (index + 1) % options.length);
        break;
      case 'ArrowUp':
        setActive(index => (index + options.length - 1) % options.length);
        break;
      case 'Home':
        setActive(0);
        break;
      case 'End':
        setActive(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        choose(options[active].value);
        break;
      case 'Escape':
        event.stopPropagation();
        setOpen(false);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <div className="agro-field agro-filter-picker" ref={field} data-open={open} data-opens-up={opensUp}>
      <span id={id + '-label'}>{label}</span>
      <button
        className="agro-filter-trigger" type="button" role="combobox"
        aria-labelledby={id + '-label ' + id + '-value'} aria-expanded={open}
        aria-controls={listId} aria-haspopup="listbox"
        aria-activedescendant={open ? listId + '-' + active : undefined}
        onClick={event => open ? setOpen(false) : show(event.currentTarget)}
        onKeyDown={navigate} onBlur={() => setOpen(false)}
      >
        <span id={id + '-value'}>{options[selected].label}</span>
      </button>
      <ul id={listId} className="agro-filter-options" aria-labelledby={id + '-label'} role="listbox" hidden={!open}>
        {options.map((option, index) => (
          <li
            key={option.value} id={listId + '-' + index} role="option"
            aria-selected={option.value === value} data-active={active === index}
            onMouseDown={event => event.preventDefault()} onClick={() => choose(option.value)}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
