# Tareas de implementación

## Fase 1: base y datos

- [x] Revisar `app/layout.tsx`, `app/globals.css` y `app/page.tsx`.
- [x] Crear el modelo TypeScript `Property` con datos mínimos.
- [x] Crear datos locales para varias propiedades.
- [x] Incluir título, ubicación, precio, valoración, categoría, fotografía, anfitrión, servicios y capacidad.
- [x] Crear la carpeta `/components`.
- [x] Prueba: ejecutar TypeScript y verificar que no existen errores de datos.

## Fase 2: componentes reutilizables

- [x] Crear `PropertyCard.tsx`.
- [x] Crear `PropertyGrid.tsx`.
- [x] Crear `LoadingState.tsx`.
- [x] Crear `EmptyState.tsx`.
- [x] Crear `ErrorState.tsx`.
- [x] Crear el contenedor base del mapa que luego será reemplazado por `PropertyMap.tsx`.
- [x] Crear `CatalogHeader.tsx`.
- [x] Crear `Breadcrumb.tsx`.
- [x] Mantener componentes como `const` y responsabilidades pequeñas.
- [x] Prueba: ejecutar lint sobre `components` y comprobar estados visibles con datos de ejemplo.

## Fase 3: página de inicio

- [x] Crear `Navbar.tsx`.
- [x] Crear `SearchBar.tsx` con `useState`.
- [x] Crear `CategoryList.tsx` con `useState`.
- [x] Reemplazar o adaptar `app/page.tsx`.
- [x] Usar `useEffect` y `setTimeout` para carga aproximada de un segundo.
- [x] Comenzar con lista vacía y `loading=true`.
- [x] Mostrar `LoadingState` durante la carga.
- [x] Filtrar tarjetas por texto en tiempo real.
- [x] Filtrar o resaltar tarjetas según categoría activa.
- [x] Mostrar una columna en móvil y varias columnas en desktop.
- [x] Navegar con `Link` a `/rooms/[id]` desde cada tarjeta.
- [x] Prueba: verificar carga, búsqueda, categoría, estado vacío y navegación.

## Fase 4: página de catálogo

- [x] Crear `app/catalog/page.tsx`.
- [x] Crear el número de resultados en `CatalogHeader`.
- [x] Añadir control Ascendente/Descendente por precio con `useState`.
- [x] Reordenar una copia local de las tarjetas sin mutar datos originales.
- [x] Reutilizar `PropertyCard` y `PropertyGrid`.
- [x] Preparar la ubicación responsive que posteriormente será ocupada por `PropertyMap`.
- [x] Navegar con `Link` a `/rooms/[id]` desde cada tarjeta.
- [x] Prueba: verificar ambos órdenes, datos originales, responsive y enlaces.

## Fase 5: detalle de habitación

- [x] Crear `app/rooms/[id]/page.tsx`.
- [x] Crear `PropertyGallery.tsx` con índice gestionado por `useState`.
- [x] Crear botones Anterior y Siguiente para recorrer fotografías.
- [x] Crear `PropertyInfo.tsx`.
- [x] Crear `HostCard.tsx` con avatar placeholder.
- [x] Crear `AmenityGrid.tsx` con icono y etiqueta.
- [x] Crear `BookingCard.tsx` con contador gestionado por `useState`.
- [x] Restringir el contador al mínimo y máximo de cada habitación.
- [x] Usar `useEffect` y `setTimeout` para cargar datos por identificador.
- [x] Mostrar `LoadingState`, datos encontrados y `ErrorState` según corresponda.
- [x] Añadir breadcrumb o botón de retorno a `/catalog` usando `Link`.
- [x] Prueba: verificar carga, ruta existente, ruta inexistente, galería, contador y retorno.

## Fase 6: integración y calidad

- [x] Ejecutar `npm run lint`.
- [x] Ejecutar `npm run build`.
- [x] Revisar que `/`, `/catalog` y `/rooms/[id]` sean las únicas rutas nuevas.
- [x] Revisar que no existan librerías de componentes ni dependencias nuevas.
- [x] Revisar que toda navegación interna use `Link`.
- [x] Revisar que no existan etiquetas `<a>` internas.
- [x] Revisar clases de Tailwind únicamente para estilos.
- [x] Revisar foco visible, teclado, etiquetas y texto alternativo.
- [x] Revisar móvil, tablet y escritorio.
- [x] Confirmar que no se implementaron pagos ni rutas adicionales fuera del alcance histórico.
- [x] Prueba final: recorrido HTTP de inicio, catálogo, detalle existente y detalle inexistente.

## Criterios de aceptación

- [x] Las tres rutas solicitadas existen y tienen estados básicos.
- [x] La búsqueda filtra en tiempo real y las categorías pueden cambiar visualmente.
- [x] La carga inicial muestra loading y termina con datos simulados.
- [x] El catálogo ordena sin modificar los datos originales y reutiliza las tarjetas.
- [x] El mapa usa Leaflet con tiles de OpenStreetMap y muestra marcadores válidos para todas las propiedades visibles.
- [x] El detalle carga por identificador, permite navegar imágenes y limita el contador de huéspedes.
- [x] Las fechas nativas permiten entrada y salida válidas y calculan el total por noches.
- [x] Todas las habitaciones del catálogo tienen una ruta `/rooms/[id]` existente.
- [x] La navegación interna usa `Link`.
- [x] El diseño usa Tailwind y componentes propios sin bibliotecas adicionales.

## Fase 7: Leaflet y OpenStreetMap

- [x] Añadir `latitude` y `longitude` válidas a todas las propiedades.
- [x] Crear `PropertyMap.tsx` con Leaflet directo y sin wrapper React.
- [x] Cargar Leaflet CSS y JavaScript desde el CDN oficial.
- [x] Crear el mapa base con tiles de OpenStreetMap.
- [x] Crear un marcador por cada propiedad visible.
- [x] Mostrar atribución de Leaflet y OpenStreetMap.
- [x] Mostrar fallback si Leaflet o los tiles no pueden cargar.
- [x] Confirmar que no se necesita API Key ni variable de entorno.
- [x] Prueba: lint, build, coordenadas válidas, marcadores, atribución y fallback.

## Fase 8: date picker y cálculo de reserva

- [x] Crear `DateRangePicker.tsx` con date inputs nativos.
- [x] Guardar entrada y salida con `useState`.
- [x] Establecer dinámicamente la fecha mínima de salida.
- [x] Invalidar salida igual o anterior a entrada.
- [x] Calcular noches válidas y total por noche.
- [x] Integrar el cálculo en `BookingCard`.
- [x] Prueba: lint, build y recorrido de rangos válidos e inválidos.

## Fase 9: cobertura completa de habitaciones

- [x] Verificar identificadores únicos en `properties`.
- [x] Comprobar que cada propiedad tiene ubicación, fotos, anfitrión, servicios y capacidad.
- [x] Abrir por HTTP cada `/rooms/[id]` correspondiente a los datos.
- [x] Verificar que existe galería, reserva, fechas y contador en cada detalle.
- [x] Mantener `ErrorState` para identificadores inexistentes.
- [x] Prueba: lint, build y recorrido completo de todos los identificadores.

## Criterios ampliados de aceptación

- [x] Leaflet carga mediante CDN y OpenStreetMap muestra marcadores para todas las habitaciones visibles.
- [x] Las coordenadas de todas las propiedades son válidas y cuentan seis pares únicos.
- [x] Las fechas nativas impiden rangos inválidos y calculan el total por noches.
- [x] Todas las habitaciones existentes tienen página de detalle accesible.
- [x] Los identificadores inexistentes muestran `ErrorState`.

## Orden de ejecución

1. Completar y probar la Fase 1.
2. Completar y probar la Fase 2.
3. Completar y probar la Fase 3.
4. Completar y probar la Fase 4.
5. Completar y probar la Fase 5.
6. Completar y probar la Fase 6.
7. Completar y probar la Fase 7.
8. Completar y probar la Fase 8.
9. Completar y probar la Fase 9.

No iniciar una fase mientras la anterior no tenga aprobadas sus pruebas.
