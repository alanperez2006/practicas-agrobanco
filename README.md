<h1 align="center">Prácticas de Agrobanco</h1>

<p align="center">Explorador de prácticas profesionales y preprofesionales publicadas en Bumeran Perú.</p>

<p align="center">
  <a href="https://practicas-agrobanco.vercel.app/#agro-explorer"><strong>Explorar vacantes ↗</strong></a>
  · <a href="https://practicas-agrobanco.vercel.app/#agro-history">Ver historial</a>
  · <a href="https://www.bumeran.com.pe/perfiles/empresa_banco-agropecuario_2226740.html">Perfil en Bumeran</a>
</p>

<p align="center"><code>Next.js</code> · <code>React</code> · <code>TypeScript</code> · <code>CSS</code></p>

## Explora las vacantes

- **Afinidad por carrera.** Elige tu carrera para ordenar las vacantes por afinidad alta, media o baja. Las de afinidad media requieren confirmar si Agrobanco acepta tu carrera como afín.
- **Búsqueda y favoritos.** Busca por cargo o requisito, filtra por tipo de práctica y guarda avisos en tu navegador.
- **Historial.** Consulta publicaciones, cambios verificados en los avisos, cierres y reaperturas.

## Revisión diaria

A la **1:00 p. m., hora de Lima**, una tarea de ChatGPT revisa Bumeran y guarda los cambios confirmados en el registro de Pages. La tarea sincroniza `public/datos.json` en `main` y Vercel publica los datos al terminar el despliegue.

El selector incorpora las carreras que se mencionan expresamente en los avisos. La fecha en la portada corresponde a la última revisión completa. [Consultar los datos publicados](https://practicas-agrobanco.vercel.app/datos.json)

## Código del explorador

| Ruta | Qué contiene |
| --- | --- |
| [`app/`](app/) | Página de Next.js, metadatos y estilos. |
| [`components/`](components/) | Filtros, fichas e historial en React. |
| [`lib/`](lib/) | Tipos de datos, lectura del registro y reglas de afinidad. |
| [`public/datos.json`](public/datos.json) | Vacantes abiertas y cerradas, fecha de revisión e historial. |
