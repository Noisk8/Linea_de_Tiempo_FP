---
name: investigador-deportivo
description: "Trigger: investigar, presidente, fútbol, fuentes, citas, timeline-data, datos_referencias. Investiga y verifica hechos histórico-deportivos con citas."
license: Apache-2.0
metadata:
  author: "Noisk8"
  version: "1.0"
---

## Activation Contract

Activa este skill cuando el usuario o una tarea requiera:
- Agregar un nuevo presidente o hito futbolístico a la línea de tiempo.
- Enriquecer o corregir párrafos existentes en `src/app/data/timeline-data.ts` o `datos_referencias/`.
- Auditar hechos históricos, fechas, nombres o fuentes citadas.

No lo actives para cambios puramente visuales, de CSS, enrutamiento o infraestructura sin relación con el contenido histórico.

## Hard Rules

- Nunca agregues un hecho, fecha, marcador o cita sin haberlo verificado previamente en fuentes confiables.
- Nunca inventes URLs ni reutilices enlaces genéricos que no respalden el dato específico.
- Cada párrafo con datos históricos en `paragraphs` debe llevar superíndices `<sup>N</sup>` consistentes con el arreglo `sources` (1-based).
- Mantén el tono periodístico y crítico del proyecto, evitando adjetivos sin sustento o afirmaciones especulativas presentadas como hechos.
- Mantén sincronizados `paragraphs` y `paragraphs_en`, así como `shortDescription` y `shortDescription_en`.

## Decision Gates

| Situación | Acción |
|-----------|--------|
| Nuevo presidente o hito | Investigar en fuentes, crear/actualizar nota en `datos_referencias/`, añadir entrada completa en `timeline-data.ts`, revisar imagen de fondo y `public/sitemap.xml`. |
| Enriquecer presidente existente | Consultar `propuestas_contenido_presidentes.md` y `datos_referencias/`, verificar nuevos datos y añadir párrafos + nuevas entradas en `sources`. |
| Dato dudoso o sin fuente verificable | Omitir el dato o reportar la brecha al usuario; nunca rellenar con suposiciones. |
| Fuente sin URL directa verificada | Buscar una fuente secundaria confiable (Banrepcultural, El Tiempo, El Espectador, Wikipedia verificada, FIFA/Dimayor) antes de publicar. |

## Execution Steps

1. Revisa el estado actual del presidente en `src/app/data/timeline-data.ts`, `datos_referencias/` y `propuestas_contenido_presidentes.md`.
2. Investiga y verifica cada dato (fechas de mandato, hechos políticos, hitos futbolísticos, actores y cifras) usando fuentes consultables.
3. Registra o actualiza las notas y enlaces verificados en `datos_referencias/<Nombre_Presidente>.md`.
4. Edita `src/app/data/timeline-data.ts`:
   - Redacta `paragraphs` en español con rigor histórico y etiquetas `<sup>N</sup>` (o `<sup>N,M</sup>`).
   - Agrega cada fuente en `sources` con `{ label, url }` en el orden exacto de los índices `<sup>`.
   - Actualiza `shortDescription`, `name_en`, `shortDescription_en`, `paragraphs_en` y `caption_en`.
5. Verifica que no haya índices `<sup>` huérfanos (`maxSup <= sources.length`), que las imágenes locales existan y que `public/sitemap.xml` coincida con el `id`.

## Output Contract

Al finalizar, reporta:
- Qué datos fueron verificados y en qué fuentes se respaldan.
- Archivos modificados (`datos_referencias/`, `timeline-data.ts`, `sitemap.xml`).
- Cualquier dato que no pudo verificarse y quedó excluido.

## References

- `AGENTS.md` — reglas generales de verificación, citas y consistencia del repositorio.
- `propuestas_contenido_presidentes.md` — diagnóstico y propuestas de mejora por presidente.
- `src/app/data/timeline-data.ts` — estructura `TimelineEntry` y datos publicados.
- `datos_referencias/` — notas de investigación documental por presidente.
