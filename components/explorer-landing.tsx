interface ExplorerLandingProps {
  openCount?: number;
  reviewed: string;
}

export function ExplorerLanding({ openCount, reviewed }: ExplorerLandingProps) {
  return (
    <section className="agro-landing agro-shell" aria-labelledby="agro-title">
      <div className="agro-hero-content">
        <h1 id="agro-title">
          Prácticas en <span className="agro-engraving agro-title-leaves" aria-hidden="true" />
          <em>Agrobanco</em>
        </h1>
        <p className="agro-subtitle">Explorador independiente de prácticas por carrera y afinidad.</p>
      </div>
      <div className="agro-art" aria-hidden="true">
        <span className="agro-engraving agro-tiles" />
      </div>
      <div className="agro-hero-actions">
        <a className="agro-cta" href="#agro-explorer">
          <span className="agro-search-icon" aria-hidden="true" /> Explorar vacantes
        </a>
        <a className="agro-history-jump" href="#agro-history">
          <svg width="24" height="26" viewBox="0 0 24 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <path d="M4 1.5h11l7 7V23a1.5 1.5 0 0 1-1.5 1.5h-16A1.5 1.5 0 0 1 3 23V3a1.5 1.5 0 0 1 1-1.5Z" />
            <path d="M15 2v6.5h6M7.5 11h9M7.5 15h10M7.5 19h7" />
          </svg>
          Ver historial
        </a>
      </div>
      <div className="agro-overview">
        <div className="agro-overview-open">
          <span className="agro-engraving agro-sprig" aria-hidden="true" />
          <span><strong>{openCount ?? '—'}</strong> avisos disponibles</span>
        </div>
        <div className="agro-landscape" aria-hidden="true">
          <span className="agro-engraving agro-mountains" />
        </div>
        <div className="agro-overview-date">
          <span className="agro-location-icon" aria-hidden="true" />
          <span>Última revisión en Lima <strong>{reviewed}</strong></span>
        </div>
      </div>
    </section>
  );
}
