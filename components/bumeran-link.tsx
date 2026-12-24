export function BumeranLink({ href, profile = false }: { href: string; profile?: boolean }) {
  return (
    <a className={profile ? 'agro-source' : 'agro-job-link'} href={href} target="_blank" rel="noopener noreferrer">
      <span>{profile ? 'Perfil en Bumeran' : 'Ver aviso en Bumeran'}</span>
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor"
        strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <path d="M4 16 16 4M5 4h11v11" />
      </svg>
    </a>
  );
}
