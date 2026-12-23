# Prácticas de Agrobanco

Explora las vacantes de prácticas profesionales y preprofesionales que Agrobanco publica en Bumeran Perú. El sitio reúne los requisitos, las carreras solicitadas y los cambios de cada aviso.

**[Explorar vacantes ↗](https://practicas-agrobanco.vercel.app/#agro-explorer)** · [Historial de cambios](https://practicas-agrobanco.vercel.app/#agro-history) · [Perfil en Bumeran](https://www.bumeran.com.pe/perfiles/empresa_banco-agropecuario_2226740.html)

## Qué puedes hacer

- **Comparar vacantes por carrera.** Al seleccionar una carrera, todas las vacantes siguen visibles y se ordenan por afinidad alta, media o baja. Si el aviso acepta carreras afines, la afinidad media indica que conviene confirmar la aceptación con Agrobanco.
- **Encontrar y guardar avisos.** Busca por palabras clave, filtra por tipo de práctica y marca tus favoritos. Los favoritos se guardan en el navegador.
- **Seguir los cambios.** Consulta nuevas publicaciones, cambios verificados en los avisos y cierres confirmados.

## Cómo se actualiza

La revisión está programada todos los días a la **1:00 p. m., hora de Lima**. Una tarea de ChatGPT revisa Bumeran y guarda los cambios confirmados en el registro. Luego sincroniza el archivo de datos en la rama `main` de GitHub. Vercel publica la actualización cuando termina el despliegue.

Las carreras mencionadas explícitamente en avisos nuevos se incorporan al selector cuando se publican los datos. La fecha que muestra el sitio corresponde a la última revisión completa.

## Estructura del proyecto

| Archivo | Contenido |
| --- | --- |
| [`app/`](app/) | Página de Next.js, metadatos y estilos. |
| [`components/`](components/) | Explorador, fichas de vacantes e historial en React. |
| [`lib/`](lib/) | Tipos de datos, lectura del registro y reglas de afinidad. |
| [`public/datos.json`](public/datos.json) | Vacantes vigentes y cerradas, fecha de revisión e historial. [Ver JSON publicado](https://practicas-agrobanco.vercel.app/datos.json). |

<details>
<summary><strong>Ejecutar en local</strong></summary>

Con Node.js 20.9 o superior, ejecuta desde la raíz del repositorio:

```sh
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Para comprobar los tipos, ejecuta `npm run typecheck`. `npm run build` genera el sitio estático en `out/`.

</details>

<details>
<summary><strong>Desplegar y verificar en Vercel</strong></summary>

1. Importa el repositorio de GitHub en Vercel. Deja el directorio raíz en la raíz del repositorio.
2. La configuración del repositorio ejecuta `npm run build` y publica `out/`, incluida la copia de `public/datos.json`.
3. Comprueba que la portada muestre las vacantes y que `/datos.json` esté disponible.
4. Para verificar la publicación diaria, comprueba el commit de `public/datos.json` en `main`, el estado del despliegue y el campo `reviewed` de la copia publicada.

La tarea de ChatGPT usa la conexión autorizada de GitHub para escribir en `public/datos.json`. En una revisión parcial conserva la fecha de la última revisión completa y publica los cambios verificados que se hayan guardado en el registro.

[Documentación de Vercel sobre Git](https://vercel.com/docs/git)

</details>
