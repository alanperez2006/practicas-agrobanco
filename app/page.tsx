import { VacancyExplorer } from '../components/vacancy-explorer';

export default function HomePage() {
  return (
    <main id="agro-careers">
      <header className="agro-masthead">
        <div className="agro-shell agro-masthead-inner">
          <a className="agro-wordmark" href="#agro-title">Prácticas en <em>Agrobanco</em></a>
          <nav aria-label="Secciones">
            <a href="#agro-explorer">Vacantes</a>
            <a href="#agro-history">Historial</a>
          </nav>
        </div>
      </header>
      <section className="agro-hero" aria-labelledby="agro-title">
        <div className="agro-shell agro-hero-inner">
          <div className="agro-hero-content">
            <h1 id="agro-title">Prácticas en <em>Agrobanco</em></h1>
            <p className="agro-subtitle">Encuentra vacantes y compara su afinidad con tu carrera.</p>
            <div className="agro-hero-actions">
              <a className="agro-cta" href="#agro-explorer">Explorar vacantes <span aria-hidden="true">↓</span></a>
              <a className="agro-history-jump" href="#agro-history">Ver historial <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="agro-art" aria-hidden="true">
            <picture>
              <source media="(max-width: 650px)" srcSet="/herbario-portada-compacta.webp" />
              <img src="/herbario-portada.webp" alt="" fetchPriority="high" width={1200} height={800} />
            </picture>
          </div>
        </div>
      </section>
      <VacancyExplorer />
    </main>
  );
}
