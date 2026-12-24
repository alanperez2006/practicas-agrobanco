import { VacancyExplorer } from '../components/vacancy-explorer';

export default function HomePage() {
  return (
    <main id="agro-careers">
      <header className="agro-masthead">
        <div className="agro-shell agro-masthead-inner">
          <a className="agro-wordmark" href="#agro-title">
            <span className="agro-engraving agro-sprig" aria-hidden="true" />
            <span>Prácticas en <em>Agrobanco</em></span>
          </a>
          <nav className="agro-desktop-nav" aria-label="Secciones">
            <a href="#agro-explorer">Vacantes</a>
            <a href="#agro-history">Historial</a>
          </nav>
          <details className="agro-menu">
            <summary aria-label="Menú"><span aria-hidden="true" /></summary>
            <nav aria-label="Secciones en móvil">
              <a href="#agro-explorer">Vacantes</a>
              <a href="#agro-history">Historial</a>
            </nav>
          </details>
        </div>
      </header>
      <VacancyExplorer />
    </main>
  );
}
