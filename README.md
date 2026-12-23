# Prácticas de Agrobanco en Vercel

El sitio incluye la revisión del 2026-12-22. En la portada puedes filtrar prácticas, consultar el historial y guardar favoritas en el navegador.

## Publicar la primera versión

1. Crea un repositorio en tu cuenta personal de GitHub. Puedes mantener el repositorio privado y publicar el sitio.
2. Sube esta carpeta al repositorio. Comprueba que `public/index.html` y `public/datos.json` queden dentro de `public`, en la raíz del repositorio.
3. En Vercel entra a **Add New → Project**, conecta GitHub e importa el repositorio.
4. En **Framework Preset** selecciona **Other**. Deja **Root Directory** en la raíz del repositorio y las opciones de compilación en sus valores por defecto. Vercel servirá la carpeta `public`.
5. Haz clic en **Deploy**. Abre la URL de producción y comprueba que muestra las vacantes. Prueba también `/datos.json` para ver los datos publicados.

## Conectar la actualización diaria

1. Conecta el complemento GitHub en ChatGPT con acceso de escritura al repositorio. En Vercel, comprueba cuál es su rama de producción. Normalmente es `main`.
2. Agrega a la tarea existente de Agrobanco el paso de publicación que aparece abajo. Sustituye los marcadores por el repositorio y la rama de producción reales. Conserva sus reglas de revisión y el horario diario de la 1:00 p. m. de Lima.
3. Ejecuta una prueba. Comprueba el commit de `public/datos.json` en GitHub y el despliegue de producción en Vercel. Si Vercel usa Hobby y el repositorio es privado, usa la misma cuenta de GitHub vinculada al propietario del proyecto de Vercel para autorizar el commit.
4. Compara `reviewed`, los avisos abiertos y los últimos eventos de `/datos.json` con el explorador de ChatGPT. La revisión empieza a la 1:00 p. m. y la versión pública aparece después de que termine la revisión y Vercel publique el commit.

### Paso para agregar a la tarea

> Después de verificar el registro y sincronizar la portada, lee la versión guardada de `state.modelContent.vacanciesView`. Lee `public/datos.json` de `<USUARIO>/<REPOSITORIO>` en la rama de producción `<RAMA>`. Usa el acceso autorizado a GitHub para actualizar únicamente ese archivo cuando cambien las vacantes, el historial o `reviewed`. Conserva el mismo esquema, incluidos `historyCount` y los ID de los avisos en `jobId`. Publica solo los campos del explorador sobre los avisos públicos de Bumeran. Excluye notas privadas y metadatos de Pages. En una revisión parcial conserva la fecha de la última revisión completa y publica los cambios que hayas confirmado y guardado. Si falla el acceso o la sincronización de Pages, conserva la última copia pública e informa la limitación. Verifica el commit. Mantén las reglas actuales de aviso de novedades.

## Documentación

- [Importar un repositorio en Vercel](https://vercel.com/docs/git)
- [Configuración de compilación y carpeta de salida](https://vercel.com/docs/deployments/configure-a-build)
- [Subir archivos a GitHub](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
