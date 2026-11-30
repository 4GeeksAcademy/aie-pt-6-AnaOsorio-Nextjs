# Plan de implementación por fases

## Fase 1: base y datos compartidos

Objetivo: preparar tipos y datos locales mínimos sin modificar todavía las páginas principales.

Trabajos:

- Revisar la estructura creada por Next.js y conservar App Router.
- Crear el modelo TypeScript de alojamiento.
- Crear datos locales simulados con identificador, precio, categoría, fotografías, anfitrión y servicios.
- Crear la carpeta `/components`.

Prueba de fase:

- Compilar el proyecto sin errores de TypeScript.
- Verificar que los datos cubren inicio, catálogo y detalle.

## Fase 2: componentes visuales reutilizables

Objetivo: construir piezas propias pequeñas antes de ensamblar las páginas.

Trabajos:

- Crear `PropertyCard`, `PropertyGrid`, `LoadingState`, `EmptyState` y `ErrorState`.
- Crear el contenedor base del mapa y `CatalogHeader`; el mapa real se incorpora en la Fase 7.
- Crear `Breadcrumb` y componentes visuales auxiliares.
- Mantener archivos independientes y menos de aproximadamente 80 líneas por componente.

Prueba de fase:

- Ejecutar lint sobre los componentes creados.
- Revisar los estados vacío, carga y error con datos controlados.

## Fase 3: página de inicio

Objetivo: completar `/` con búsqueda, categorías y carga simulada.

Trabajos:

- Crear o reemplazar `app/page.tsx` para ensamblar `Navbar`, `CategoryList` y `PropertyGrid`.
- Crear `Navbar`, `SearchBar` y `CategoryList` como componentes propios.
- Implementar `useState` para texto y categoría.
- Implementar `useEffect` y `setTimeout` para carga inicial.
- Conectar cada `PropertyCard` con `/rooms/[id]` mediante `Link`.

Prueba de fase:

- Ejecutar lint y build.
- Comprobar búsqueda en tiempo real, categorías activas, carga, estado vacío y enlace de tarjetas.
- Comprobar una sola columna en móvil y varias columnas en escritorio.

## Fase 4: catálogo

Objetivo: completar `/catalog` reutilizando las tarjetas de inicio.

Trabajos:

- Crear `app/catalog/page.tsx`.
- Crear `CatalogHeader` con estado de ordenación Ascendente/Descendente.
- Reutilizar `PropertyGrid` y `PropertyCard`.
- Preparar el contenedor responsive que posteriormente será reemplazado por `PropertyMap`.

Prueba de fase:

- Ejecutar lint y build.
- Confirmar que el precio asciende o desciende correctamente.
- Confirmar que los datos originales no cambian.
- Preparar ubicación responsive del mapa a la derecha en escritorio y debajo en móvil.

## Fase 5: detalle de habitación

Objetivo: completar `/rooms/[id]` con carga por ruta y componentes específicos.

Trabajos:

- Crear `app/rooms/[id]/page.tsx`.
- Crear `PropertyGallery`, `PropertyInfo`, `HostCard`, `AmenityGrid` y `BookingCard`.
- Implementar carga simulada por identificador con `useEffect` y `setTimeout`.
- Implementar índice de galería con `useState`.
- Implementar contador de huéspedes con límites mínimo y máximo.
- Añadir `Breadcrumb` hacia `/catalog` usando `Link`.

Prueba de fase:

- Ejecutar lint y build.
- Comprobar loading, dato encontrado y identificador inexistente.
- Probar botones Anterior/Siguiente y límites del contador.
- Comprobar layout móvil y escritorio.

## Fase 6: integración y revisión final

Objetivo: verificar consistencia global y calidad sin ampliar el alcance.

Trabajos:

- Revisar navegación completa con `/` -> `/rooms/[id]` y `/catalog` -> `/rooms/[id]` -> `/catalog`.
- Revisar estados de foco, etiquetas, contraste y texto alternativo.
- Revisar que no existan dependencias nuevas ni etiquetas `<a>` internas.
- Revisar que no existan rutas o funcionalidades fuera del alcance.

Prueba de fase:

- Ejecutar `npm run lint` y `npm run build`.
- Realizar recorrido manual en móvil y escritorio.
- Confirmar criterios de aceptación de `spec.md`.

## Fase 7: Leaflet y OpenStreetMap

Objetivo: reemplazar el mapa placeholder por Leaflet, usar tiles gratuitos de OpenStreetMap y añadir ubicación geográfica a todas las propiedades.

Trabajos:

- Añadir latitud y longitud a cada propiedad.
- Crear `PropertyMap` sin wrapper React de mapas.
- Cargar Leaflet CSS y JavaScript desde el CDN oficial.
- Crear el mapa base con tiles de OpenStreetMap.
- Crear un marcador por cada propiedad visible.
- Mostrar atribución de OpenStreetMap y Leaflet.
- Añadir fallback si Leaflet o los tiles no pueden cargar.

Prueba de fase:

- Ejecutar lint y build.
- Comprobar que cada propiedad tiene coordenadas válidas.
- Verificar marcadores, atribución, fallback y comportamiento responsive.
- Confirmar que no se necesita API Key ni variable de entorno.

## Fase 8: date picker y cálculo de reserva

Objetivo: hacer funcional el rango de fechas dentro de `BookingCard`.

Trabajos:

- Añadir date inputs nativos de entrada y salida.
- Gestionar fechas con `useState`.
- Actualizar la fecha mínima de salida al cambiar entrada.
- Impedir rangos finales inválidos.
- Calcular noches y importe total sin redondeos incorrectos.

Prueba de fase:

- Ejecutar lint y build.
- Verificar entrada, salida, cambio de entrada, rango inválido y total correcto.

## Fase 9: cobertura completa de habitaciones

Objetivo: comprobar que todas las habitaciones sean navegables y tengan datos completos.

Trabajos:

- Revisar identificadores únicos.
- Abrir la ruta de detalle de cada propiedad.
- Verificar carga, galería, anfitrión, servicios, reserva y coordenadas.
- Mantener `ErrorState` para identificadores externos inexistentes.

Prueba de fase:

- Ejecutar lint y build.
- Recorrer todos los identificadores de `properties` mediante HTTP.
- Confirmar que ninguna propiedad falla o apunta a una ruta inexistente.

## Secuencia de entrega

Cada fase debe completarse y aprobar sus pruebas antes de comenzar la siguiente. No mezclar implementación de una fase posterior con una fase incompleta.
