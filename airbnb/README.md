# Aplicación de alquiler de alojamientos

Aplicación responsive para explorar apartamentos y casas, consultar sus detalles y simular una reserva. Está desarrollada con Next.js App Router, React, TypeScript y Tailwind CSS.

## Características principales

- Inicio con navegación, búsqueda en tiempo real y categorías.
- Catálogo con ordenación ascendente y descendente por precio.
- Mapa con Leaflet y tiles de OpenStreetMap, sin API Key.
- Marcadores vinculados a las propiedades y popups con ubicación y precio.
- Página de detalle por identificador dinámico.
- Galería de fotografías con controles Anterior y Siguiente.
- Información del anfitrión y cuadrícula de servicios.
- Contador de huéspedes dentro de límites mínimos y máximos.
- Fechas nativas de entrada y salida con validación y cálculo de noches.
- Estados de carga, vacío y error.
- Tres fotografías locales de referencia por propiedad.
- Diseño responsive y navegación mediante `Link`.

La aplicación usa componentes propios y no incluye Shadcn, MUI, Ant Design, Chakra ni otras bibliotecas de componentes.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio, búsqueda, categorías y propiedades |
| `/catalog` | Resultados, ordenación por precio y mapa |
| `/rooms/[id]` | Galería, información, anfitrión, servicios y reserva |

No se implementan autenticación, pagos, confirmación de reserva, administración ni rutas adicionales.

## Tecnologías

- Next.js 16.4.6 con App Router
- React 19.3
- TypeScript 5
- Tailwind CSS 4
- Leaflet 1.9.4 cargado desde CDN
- OpenStreetMap como proveedor de tiles
- `next/image` para imágenes locales

## Estructura

```text
app/
  page.tsx                Inicio
  catalog/page.tsx        Catálogo y mapa
  rooms/[id]/page.tsx     Detalle dinámico
  layout.tsx              Layout raíz
  globals.css             Estilos globales
components/
  Navbar.tsx
  SearchBar.tsx
  CategoryList.tsx
  PropertyCard.tsx
  PropertyGrid.tsx
  CatalogHeader.tsx
  PropertyMap.tsx
  PropertyGallery.tsx
  PropertyInfo.tsx
  HostCard.tsx
  AmenityGrid.tsx
  BookingCard.tsx
  DateRangePicker.tsx
  LoadingState.tsx
  EmptyState.tsx
  ErrorState.tsx
  Breadcrumb.tsx
lib/
  properties.ts
public/properties/
  18 fotografías locales
context.md
spec/
  spec.md
  plan.md
  tasks.md
```

## Datos de ejemplo

Las propiedades se encuentran en `lib/properties.ts`. Cada propiedad incluye:

- `id` único.
- Título y ubicación.
- Latitud y longitud.
- Precio por noche.
- Valoración y número de reseñas.
- Categoría.
- Tres fotografías locales.
- Nombre y antigüedad del anfitrión.
- Servicios.
- Límites mínimo y máximo de huéspedes.

Identificadores disponibles:

- `casa-mar`
- `villa-pinos`
- `loft-centro`
- `cabaña-lago`
- `atelier-arte`
- `casa-bosque`

## Instalación

Requisitos:

- Node.js 20 o posterior.
- npm.

Desde la carpeta `airbnb`:

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Comandos

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Comportamiento

### Inicio

- `SearchBar` guarda el texto con `useState` y filtra tarjetas en tiempo real.
- `CategoryList` guarda la categoría activa y aplica el estado visual correspondiente.
- `useEffect` inicia una carga simulada de un segundo.
- Mientras carga se muestra `LoadingState`.
- La cuadrícula usa una columna en móvil y varias columnas en pantallas mayores.
- Cada `PropertyCard` navega a `/rooms/[id]` mediante `Link`.

### Catálogo

- `CatalogHeader` permite ordenación ascendente o descendente por precio.
- El catálogo usa una copia local antes de ordenar, sin modificar los datos originales.
- Se reutiliza `PropertyCard` y `PropertyGrid`.
- `PropertyMap` muestra un marcador por propiedad visible.
- En móvil el mapa aparece debajo de las tarjetas y en escritorio a la derecha.

### Detalle

- La página lee el identificador dinámico de la URL.
- `useEffect` simula la carga de datos y muestra estados de carga o error.
- `PropertyGallery` mantiene el índice activo con `useState`.
- Los botones Anterior y Siguiente recorren las tres fotografías.
- `HostCard` muestra avatar placeholder, nombre y antigüedad.
- `AmenityGrid` presenta servicios en pares icono y etiqueta.
- `DateRangePicker` usa date inputs nativos.
- La salida debe ser posterior a la entrada.
- `BookingCard` calcula noches y importe total.
- El contador de huéspedes respeta mínimo y máximo.
- `Breadcrumb` permite volver a `/catalog`.

## Mapa Leaflet

El mapa usa:

- Leaflet CSS y JavaScript desde el CDN de unpkg.
- Tiles públicos de OpenStreetMap.
- Marcadores construidos con latitud y longitud locales.
- Popups con título, ubicación y precio.
- Fallback si Leaflet o los tiles no pueden cargar.

No usa API Key ni requiere variables de entorno.

## Fotografías

Las imágenes están guardadas en `public/properties` y se sirven localmente. Las tarjetas usan `next/image` con tamaño responsive. La galería usa la fotografía activa, texto alternativo descriptivo y prioridad de carga.

## Diseño y responsive

- Fondo neutro, texto oscuro y superficies claras.
- Bordes redondeados moderados y sombras ligeras.
- Controles táctiles con altura aproximada mínima de 44 px.
- Categorías desplazables en móvil.
- Móvil: una columna y mapa debajo.
- Tablet: dos columnas.
- Escritorio: hasta tres columnas y mapa lateral.
- Detalle en una columna en móvil y reserva lateral en escritorio.

## Accesibilidad

- Navegación interna mediante `Link`.
- Campos con etiquetas asociadas.
- Foco visible en enlaces y controles.
- Texto alternativo en fotografías.
- Estados activo, deshabilitado, vacío, carga y error.
- HTML semántico y ARIA solo cuando sea necesario.

## Restricciones técnicas

- Sin librerías de componentes preconstruidas.
- Sin wrappers React de mapas.
- Sin librerías externas de fechas o iconos.
- Sin nuevas dependencias.
- Sin datos sensibles en el cliente.
- Componentes funcionales declarados con `const`.
- Componentes separados dentro de `/components` y responsabilidades pequeñas.

## Documentación adicional

- `context.md`: objetivo, usuarios, páginas, comportamiento y calidad.
- `spec/spec.md`: especificación funcional y técnica.
- `spec/plan.md`: implementación por fases.
- `spec/tasks.md`: tareas y criterios de aceptación.

## Validación

```bash
npm run lint
npm run build
```

Verificaciones principales:

- Las rutas `/`, `/catalog` y `/rooms/[id]` están disponibles.
- Las seis propiedades tienen detalle y fotografías.
- El mapa muestra coordenadas y marcadores.
- La búsqueda, categorías y ordenación funcionan localmente.
- Las fechas y el contador tienen límites válidos.
