# Especificación funcional y técnica

## Alcance

Implementar una aplicación responsive de alquiler de apartamentos y casas con Next.js App Router, React, TypeScript y Tailwind CSS.

Solo se implementarán estas rutas:

- `/`: inicio y exploración.
- `/catalog`: catálogo con ordenación y mapa gratuito con Leaflet y OpenStreetMap.
- `/rooms/[id]`: detalle de una habitación con fechas y cálculo funcional.

No se implementarán rutas nuevas ni funcionalidades adicionales no solicitadas, incluidos:

- `/search` y `/properties/[id]`.
- Confirmación de reserva y proceso de pago.
- Pago, autenticación, panel de anfitrión o administración.
- Bibliotecas de componentes, wrappers React de mapas, librerías de fechas o paquetes de iconos externas.
- API Key o cuenta externa para el mapa.

## Restricciones obligatorias

- Usar únicamente Tailwind CSS para estilos mediante clases de utilidad.
- Usar componentes propios dentro de `/components`, con un archivo por componente.
- Declarar componentes funcionales con `const`; no usar componentes de clase.
- Mantener aproximadamente menos de 80 líneas de JSX y lógica por componente.
- Usar `Link` de Next.js para toda navegación interna.
- Nunca usar una etiqueta `<a>` para enlaces internos.
- No añadir dependencias ni paquetes.
- Mantener una identidad visual propia sin copiar la marca de la referencia.
- Usar placeholders propios para fotografías y avatar.
- Cargar Leaflet CSS y Leaflet JavaScript desde el CDN oficial.
- Usar OpenStreetMap como proveedor de tiles sin API Key.
- Mostrar la atribución requerida por OpenStreetMap y Leaflet.
- Usar date inputs nativos de HTML para entrada y salida, sin librería externa.

## Datos simulados

El proyecto podrá usar datos locales en archivos o módulos propios. Cada alojamiento debe contener, como mínimo:

- Identificador.
- Título.
- Ubicación.
- Precio por noche.
- Valoración.
- Categoría.
- Fotografía o lista de fotografías placeholder.
- Número mínimo y máximo de huéspedes.
- Nombre del anfitrión.
- Antigüedad del anfitrión.
- Servicios disponibles.
- Número de reseñas.

Los datos deben compartirse únicamente cuando simplifiquen la reproducción de la misma propiedad en inicio, catálogo y detalle.

## Página de inicio

Ruta: `/`

### Navbar

- Mostrar logo, campo de búsqueda y acciones de usuario.
- El campo de búsqueda debe usar `useState`.
- Filtrar las tarjetas visibles en tiempo real mientras se escribe.
- No recargar la página ni navegar al modificar el texto.

### Categorías

- Mostrar una fila horizontal con categorías como Playa, Mansiones y Tendencias.
- Usar `useState` para guardar la categoría activa.
- Aplicar estado visual activo claramente y conservar el estilo por teclado y táctil.

### Carga inicial

- Iniciar con una lista vacía y estado de carga activo.
- Usar `useEffect` y `setTimeout` para simular una carga aproximada de un segundo.
- Mostrar `LoadingState` mientras carga.
- Mostrar las tarjetas al completar la carga.

### Cuadrícula de alojamientos

- Mostrar una columna en móvil.
- Mostrar dos o más columnas en tablet y escritorio.
- Cada `PropertyCard` debe incluir fotografía placeholder, título, precio por noche y valoración con estrellas.
- Cada tarjeta debe navegar mediante `Link` a `/rooms/[id]`.
- Mostrar `EmptyState` si no existen coincidencias.

## Página de catálogo

Ruta: `/catalog`

- Mostrar el número de resultados y un control Ascendente/Descendente por precio.
- Usar `useState` para guardar el criterio de ordenación.
- Reordenar una lista mostrada sin mutar ni reemplazar los datos originales.
- Reutilizar exactamente `PropertyCard`.
- Mostrar `EmptyState` si no hay resultados.
- Mostrar `PropertyMap` con Leaflet JavaScript y Leaflet CSS.
- Añadir un marcador por cada alojamiento visible y coordinarlo con sus latitud y longitud.
- Usar tiles de OpenStreetMap como mapa base.
- En escritorio, colocar el mapa a la derecha de las tarjetas.
- En móvil, colocar el mapa debajo de las tarjetas.
- Mostrar un fallback visible si Leaflet o los tiles no pueden cargarse.

## Página de detalle

Ruta: `/rooms/[id]`

- Leer el identificador dinámico de la URL.
- Usar `useEffect` y `setTimeout` para simular la carga de la habitación.
- Mostrar `LoadingState` mientras no existan datos.
- Mostrar `ErrorState` si el identificador no existe.
- Implementar `PropertyGallery` con índice visible y botones Anterior y Siguiente.
- Implementar la cabecera con título, valoración, número de reseñas y ubicación.
- Implementar `HostCard` con avatar placeholder, nombre y años como anfitrión.
- Implementar `AmenityGrid` con icono y etiqueta en cuadrícula.
- Implementar `BookingCard` con precio por noche, contador de huéspedes y CTA.
- El contador debe respetar mínimo y máximo de la habitación.
- Mostrar `DateRangePicker` con fecha de entrada y salida mediante date inputs nativos.
- Impedir que la salida sea igual o anterior a la entrada.
- Calcular el importe como precio por noche multiplicado por noches válidas.
- Mostrar un breadcrumb o botón `Volver al catálogo` hacia `/catalog`.

## Componentes previstos

- `Navbar`
- `SearchBar`
- `CategoryList`
- `PropertyCard`
- `PropertyGrid`
- `CatalogHeader`
- `PropertyMap`
- `DateRangePicker`
- `PropertyGallery`
- `PropertyInfo`
- `HostCard`
- `AmenityGrid`
- `BookingCard`
- `Breadcrumb`
- `EmptyState`
- `Footer`
- `ErrorState`
- `LoadingState`

Los componentes deben dividirse en archivos independientes dentro de `/components`.

## Responsive y diseño visual

- Fondo claro y neutro con texto oscuro y gris secundario.
- Color de acento moderado para selección y acciones principales.
- Bordes redondeados moderados y sombras ligeras o inexistentes.
- Controles táctiles con una altura aproximada mínima de 44 px.
- Espaciado lateral pequeño en móvil y mayor en tablet/escritorio.
- Categorías desplazables horizontalmente en móvil.
- Navegación inferior opcional solo si no oculta contenido; no es obligatoria.
- Detalle en una columna en móvil y distribución principal con reserva lateral en escritorio.

## Accesibilidad y calidad

- Navegación completa con teclado.
- Foco visible en enlaces y controles.
- Etiquetas asociadas a los campos.
- Texto alternativo descriptivo en imágenes placeholder.
- Estados activo, deshabilitado, carga, vacío y error identificables sin depender solo del color.
- HTML semántico y atributos ARIA únicamente cuando sean necesarios.
- TypeScript estricto para datos, props y estados.
- Sin datos sensibles ni credenciales.

## Integridad de habitaciones

- Todos los elementos de `properties` deben tener `id`, `latitude`, `longitude` y datos completos de detalle.
- Los identificadores deben ser únicos.
- Cada propiedad del catálogo debe tener una página `/rooms/[id]` accesible mediante el identificador compartido.
- El mapa debe contener un marcador por cada propiedad visible.
- Las coordenadas deben caer dentro de un rango geográfico válido.
- El recorrido de aceptación debe abrir cada identificador documentado y verificar que carga una habitación existente.

## Criterios de aceptación

- Las tres rutas solicitadas existen y tienen estados funcionales básicos.
- La búsqueda filtra en tiempo real y las categorías pueden cambiar visualmente.
- La carga inicial muestra loading y termina con datos simulados.
- El catálogo ordena sin modificar los datos originales y reutiliza las tarjetas.
- El mapa usa Leaflet con tiles de OpenStreetMap y muestra marcadores válidos para todas las propiedades visibles.
- El detalle carga por identificador, permite navegar imágenes y limita el contador de huéspedes.
- Las fechas nativas permiten seleccionar entrada y salida válidas y calculan el total por noches.
- Todas las habitaciones del catálogo existen en `/rooms/[id]` y no generan identificador inexistente.
- La navegación interna usa `Link`.
- El diseño funciona en móvil, tablet y escritorio sin bibliotecas adicionales.
