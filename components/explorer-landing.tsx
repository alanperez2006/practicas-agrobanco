interface ExplorerLandingProps {
  openCount?: number;
  careerCount?: number;
  reviewed: string;
}

export function ExplorerLanding({ openCount, careerCount, reviewed }: ExplorerLandingProps) {
  return (
    <section className="agro-landing agro-shell" aria-labelledby="agro-title">
      <div className="agro-hero-content">
        <h1 id="agro-title">Prácticas en <em>Agrobanco</em></h1>
        <p className="agro-subtitle">Explorador independiente de prácticas por carrera y afinidad.</p>
      </div>
      <div className="agro-art" aria-hidden="true">
        <picture>
          <source media="(max-width: 650px)" srcSet="/herbario-portada-compacta.webp" />
          <img src="/herbario-portada.webp" alt="" fetchPriority="high" width={1200} height={800} />
        </picture>
      </div>
      <div className="agro-hero-actions">
        <a className="agro-cta" href="#agro-explorer"><span className="agro-search-icon" aria-hidden="true" /> Explorar vacantes</a>
        <a className="agro-history-jump" href="#agro-history"><span className="agro-history-icon" aria-hidden="true" /> Ver historial</a>
      </div>
      <div className="agro-overview">
        <div className="agro-overview-open">
          <span className="agro-engraving agro-sprig" aria-hidden="true" />
          <span><strong>{openCount ?? '—'}</strong> avisos disponibles</span>
        </div>
        <div className="agro-overview-careers">
          <span className="agro-engraving agro-mountains" aria-hidden="true" />
          <span><strong>{careerCount ?? '—'}</strong> carreras mencionadas</span>
        </div>
        <div className="agro-overview-date">
          <span className="agro-location-icon" aria-hidden="true" />
          <span>Última revisión en Lima <strong>{reviewed}</strong></span>
        </div>
      </div>
    </section>
  );
}
