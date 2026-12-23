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
| [`public/index.html`](public/index.html) | Interfaz, estilos y JavaScript del explorador. |
| [`public/datos.json`](public/datos.json) | Vacantes vigentes y cerradas, fecha de revisión e historial. [Ver JSON publicado](https://practicas-agrobanco.vercel.app/datos.json). |

<details>
<summary><strong>Ejecutar en local</strong></summary>

Si tienes Python 3, ejecuta desde la raíz del repositorio:

```sh
python -m http.server 8000 --directory public
```

Abre [localhost:8000](http://localhost:8000). El servidor local permite que el explorador cargue el archivo de datos.

</details>

<details>
<summary><strong>Desplegar y verificar en Vercel</strong></summary>

1. Importa el repositorio de GitHub en Vercel. Selecciona **Other** como preset y deja el directorio raíz en la raíz del repositorio.
2. Configura `main` como rama de producción. Vercel sirve los archivos de `public`.
3. Comprueba que la portada muestre las vacantes y que `/datos.json` esté disponible.
4. Para verificar la publicación diaria, comprueba el commit de `public/datos.json` en `main`, el estado del despliegue y el campo `reviewed` de la copia publicada.

La tarea de ChatGPT usa la conexión autorizada de GitHub para escribir en `public/datos.json`. En una revisión parcial conserva la fecha de la última revisión completa y publica los cambios verificados que se hayan guardado en el registro.

[Documentación de Vercel sobre Git](https://vercel.com/docs/git)

</details>
