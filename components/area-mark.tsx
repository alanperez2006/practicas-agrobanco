// Dibujos en un mismo plano para que el tamaño y el relieve no dependan de la afinidad.
const marks = {
  data: (
    <>
      <rect x="3" y="4" width="110" height="62" rx="4" />
      <g fill="currentColor" strokeWidth="1">
        <path d="M12 15h12v10H12z M29 15h12v10H29z M12 30h12v10H12z M29 30h12v10H29z M12 45h12v10H12z M29 45h12v10H29z" />
        <circle cx="52" cy="46" r="3" /><circle cx="70" cy="30" r="3" />
        <circle cx="82" cy="36" r="3" /><circle cx="100" cy="19" r="3" />
      </g>
      <path d="m52 46 18-16 12 6 18-17" />
    </>
  ),
  finance: (
    <>
      <path d="M4 50V38h12v12z M24 50V28h12v22z M44 50V16h12v34z M64 50V4h12v46z" />
      <rect x="102" y="5" width="55" height="66" rx="5" />
      <path d="M95 18h13 M95 31h13 M95 44h13 M95 57h13 M117 20h28 M117 31h28 M117 42h28 M117 53h19" />
    </>
  ),
  risk: (
    <>
      <path d="M61 53H7q-3 0-3-3V9q0-3 3-3h81q3 0 3 3v10M33 64h26M43 54v10M13 42l17-14 13 8 23-20m-12 0h12v12" />
      <path d="M87 24q11 7 23 8c0 20-10 29-23 35-13-6-23-15-23-35q12-1 23-8zM77 45l7 7 13-14" />
    </>
  ),
  desk: (
    <>
      <path d="M7 42 20 24h11M91 24h5l13 18M7 42h32l6 10h26l6-10h32v21H7z" />
      <path d="M31 41V14h52v27M40 14V5h51v28M42 24h30M42 33h20" />
    </>
  ),
  contracts: (
    <>
      <path d="M58 65H13V5h45l13 13v12M57 6v14h13M24 19h19M24 30h34M24 40h19M24 55q9-15 9-6t13 1" />
      <path d="m61 62 4-14 31-32a7 7 0 0 1 10 10L74 58zM87 25l10 10M66 48l8 9M84 64h24" />
    </>
  ),
  expenses: (
    <>
      <path d="M9 60q-4 0-4-4V23q0-4 4-4h46q4 0 4 4v33q0 4-4 4H9ZM23 18v-7q0-4 4-4h10q4 0 4 4v7M17 20v39M47 20v39M26 32h11v8H26z" />
      <ellipse cx="89" cy="37" rx="20" ry="7" />
      <path d="M69 37v20c0 10 40 10 40 0V37M69 47c0 10 40 10 40 0M89 20V7m-12 15-5-8m29 8 5-8" />
    </>
  ),
  fleet: (
    <>
      <path d="M4 51V13h61v38H34M4 51h9M65 24h23l19 18v9H98M65 51h12M75 24v17h30M14 23h30m-30 10h19" />
      <circle cx="23" cy="53" r="10" /><circle cx="88" cy="53" r="10" />
      <path strokeWidth="5" d="M23 53h.1M88 53h.1" />
    </>
  ),
  marketing: (
    <>
      <path d="M25 24h13L83 6v50L38 40H25q-14 0-14-8t14-8ZM38 24v16M73 11v40M25 40l6 23h14l-6-22M96 22l11-8m-10 18h15M96 42l11 8M47 28l16-6" />
    </>
  ),
  collections: (
    <>
      <path d="M60 60H9q-4 0-4-4V16a4 4 0 0 1 4-4h24l9 9h30M6 29h51M15 39h27M15 49h19" />
      <circle cx="86" cy="45" r="21" />
      <path d="M92 37h-9a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8h-9m6-20v4m0 16v4" />
    </>
  ),
  infrastructure: (
    <>
      <path d="M35 17H5v46h67V6H35v57M15 28h10m-10 11h10m-10 11h10M45 18h5m9 0h4M45 29h5m9 0h4M45 40h5m9 0h4M49 63V51h10v12" />
      <path d="M83 24v39h28zM90 47v9h6z" />
    </>
  ),
  logistics: (
    <>
      <path d="M6 64V24L58 5l52 19v40H6ZM17 64V29h82v35M18 37h80M30 64V45h27v19M40 45v6h7v-6M62 64V45h25v19M71 45v6h7v-6M50 18h16" />
    </>
  ),
  legal: (
    <>
      <path d="M58 17v42M33 65h50M44 58h28M15 20c14 0 21-9 37-9m12 0c16 0 23 9 37 9" />
      <circle cx="58" cy="11" r="6" />
      <path d="m6 43 16-23 16 23c-5 13-27 13-32 0h32m40 0 16-23 16 23c-5 13-27 13-32 0h32" />
    </>
  ),
  insurance: (
    <>
      <path d="M8 49V9h64v9M8 49h33M20 21h36M20 31h23M20 40h12M76 18q12 8 27 9 0 26-27 39-27-13-27-39 15-1 27-9zM64 40l9 8 15-17" />
    </>
  ),
  general: (
    <>
      <rect x="10" y="18" width="96" height="46" rx="5" />
      <path d="M39 17v-6q0-5 5-5h28q5 0 5 5v6M10 33q12 7 41 7m14 0q29 0 41-7M51 35h14v12H51z" />
    </>
  ),
};

export type AreaIcon = keyof typeof marks;

export function AreaMark({ icon }: { icon: AreaIcon }) {
  return (
    <svg className="agro-vacancy-icon" data-icon={icon} aria-hidden="true"
      viewBox={icon === 'finance' ? '0 0 162 75' : '0 0 116 70'}
      stroke="currentColor" strokeWidth="2.95" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {marks[icon]}
    </svg>
  );
}
