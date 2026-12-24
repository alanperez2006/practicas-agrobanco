export function AreaMark({ icon }: { icon: string }) {
  if (icon !== 'data' && icon !== 'finance') {
    return <span className="agro-vacancy-icon" data-icon={icon} aria-hidden="true" />;
  }

  return (
    <svg
      className="agro-vacancy-icon"
      data-icon={icon}
      viewBox={icon === 'data' ? '0 0 112 66' : '0 0 162 75'}
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      aria-hidden="true"
    >
      {icon === 'data' ? (
        <>
          <rect x="3" y="3" width="106" height="60" rx="4" />
          <g fill="currentColor" strokeWidth="1">
            <path d="M11 14h12v10H11z M28 14h12v10H28z M11 29h12v10H11z M28 29h12v10H28z M11 44h12v10H11z M28 44h12v10H28z" />
            <circle cx="51" cy="45" r="3" /><circle cx="68" cy="29" r="3" />
            <circle cx="79" cy="35" r="3" /><circle cx="96" cy="19" r="3" />
          </g>
          <path d="m51 45 17-16 11 6 17-16" />
        </>
      ) : (
        <>
          <path d="M4 50V38h12v12z M24 50V28h12v22z M44 50V16h12v34z M64 50V4h12v46z" />
          <rect x="102" y="5" width="55" height="66" rx="5" />
          <path d="M95 18h13 M95 31h13 M95 44h13 M95 57h13 M117 20h28 M117 31h28 M117 42h28 M117 53h19" />
        </>
      )}
    </svg>
  );
}
