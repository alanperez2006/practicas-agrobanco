import { VacancyExplorer } from '../components/vacancy-explorer';

export default function HomePage() {
  return (
    <main id="agro-careers">
      <section className="agro-hero" aria-labelledby="agro-title">
        <div className="agro-art" aria-hidden="true" />
        <div className="agro-hero-content">
          <p className="agro-eyebrow">Seguimiento laboral <span /> Bumeran Perú</p>
          <h1 id="agro-title">Prácticas en<br /><em>Agrobanco.</em></h1>
          <p className="agro-subtitle">Explora las prácticas de Agrobanco y compara la afinidad de cada aviso con tu carrera.</p>
          <div className="agro-hero-actions">
            <a className="agro-cta" href="#agro-explorer">Explorar vacantes <span aria-hidden="true">↓</span></a>
            <a className="agro-history-jump" href="#agro-history">Ver historial <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>
      <VacancyExplorer />
    </main>
  );
}
