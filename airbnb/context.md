# Contexto: aplicación de alquiler de apartamentos y casas

## Objetivo

Crear una aplicación web para descubrir, comparar y reservar apartamentos y casas disponibles para alquiler temporal. La experiencia debe permitir a los usuarios buscar alojamientos por destino y fechas, revisar información relevante y acceder a una página de detalle con las condiciones de la reserva.

La aplicación se desarrollará con Next.js App Router, React y TypeScript. Los estilos se implementarán exclusivamente con Tailwind CSS. No se utilizarán bibliotecas de componentes ni dependencias adicionales.

## Usuarios

### Huésped

- Busca alojamiento por destino, fechas y número de huéspedes.
- Filtra y compara propiedades según precio, ubicación y características.
- Consulta fotografías, descripción, servicios, reglas y ubicación aproximada.
- Inicia una solicitud de reserva y revisa el resumen antes de confirmar.

### Anfitrión

- Publica información sobre apartamentos y casas disponibles.
- Indica ubicación, precio, capacidad, servicios y reglas del alojamiento.
- Mantiene actualizada la disponibilidad y los datos principales de la propiedad.

### Administrador

- Revisa el contenido publicado y la información de usuarios o propiedades.
- Modera propiedades que incumplan las reglas de publicación.
- Supervisa reservas y estados operativos.

## Páginas

### Inicio

Ruta esperada: `/`

Presenta:

- Cabecera con navegación y acceso principal.
- Buscador de destino, fechas y huéspedes.
- Sección de categorías o tipos de alojamiento.
- Listado de propiedades destacadas.
- Acciones para explorar más resultados y entrar en el detalle de una propiedad.

### Resultados de búsqueda

Ruta esperada: `/search`

Presenta:

- Parámetros de búsqueda activos.
- Filtros para precio, tipo de propiedad, capacidad y servicios.
- Contador de alojamientos encontrados.
- Grid responsive de tarjetas de propiedades.
- Estado vacío cuando no existan coincidencias.

Los filtros deben poder combinarse y reflejarse en la interfaz. La eliminación o modificación de criterios debe actualizar inmediatamente los resultados disponibles.

### Detalle de propiedad

Ruta esperada: `/properties/[id]`

Presenta:

- Galería de imágenes.
- Nombre, ubicación, valoración, tipo y capacidad.
- Descripción completa del alojamiento.
- Servicios incluidos y reglas principales.
- Información del anfitrión.
- Panel de reserva con fechas, huéspedes y cálculo de precio.
- Acciones para abrir el proceso de reserva o volver a resultados.

### Catálogo

Ruta esperada: `/catalog`

Presenta:

- Cabecera con el número de resultados disponibles.
- Control de ordenación entre Ascendente y Descendente por precio.
- Cuadrícula reutilizada de tarjetas de alojamiento.
- Área de mapa con Leaflet y OpenStreetMap a la derecha en escritorio y debajo de las tarjetas en móvil.
- Estado vacío cuando no existan coincidencias.

El control de ordenación debe estar guardado en estado local y reordenar las tarjetas sin reemplazar ni modificar los datos originales. Cada alojamiento debe tener coordenadas válidas y mostrarse como marcador en el mapa. La selección o interacción con los marcadores debe identificar la propiedad correspondiente sin sustituir la navegación existente.

### Detalle de habitación

Ruta esperada: `/rooms/[id]`

Presenta:

- Estado de carga mientras se recuperan los datos simulados de la habitación según el identificador de la URL.
- Galería superior de fotografías con índice activo, botón Anterior y botón Siguiente.
- Título, valoración con estrellas, número de reseñas y ubicación.
- Fila del anfitrión con avatar, nombre y antigüedad como anfitrión.
- Cuadrícula de servicios con icono y etiqueta.
- Tarjeta de reserva con precio por noche, campos funcionales de entrada y salida, cálculo de noches, contador de huéspedes y botón CTA.
- Botón de volver o breadcrumb para regresar al catálogo.

El contador debe respetar un mínimo y un máximo definidos por cada habitación. No se pueden introducir invitados negativos ni superar la capacidad disponible. Las fechas deben impedir salida anterior o igual a entrada y deshabilitar rangos incompatibles. El importe total debe calcularse solo con noches válidas.

### Confirmación de reserva

Ruta esperada: `/booking/confirmation`

Presenta:

- Resumen de la propiedad seleccionada.
- Fechas de entrada y salida.
- Número de huéspedes.
- Desglose de precios y importe total.
- Confirmación o error del proceso.

Esta página solo debe mostrar una reserva válida. Si faltan datos necesarios, debe dirigir al usuario al flujo correspondiente.

## Componentes

Los nombres indicados se conservarán exactamente en las implementaciones futuras:

- `Navbar`: navegación principal, logo y acciones de acceso.
- `SearchBar`: búsqueda de destino, fechas y huéspedes.
- `CategoryList`: categorías o tipos de alojamiento seleccionables.
- `PropertyCard`: resumen visual de una propiedad dentro de listados.
- `PropertyGrid`: distribución responsive de `PropertyCard`.
- `FilterPanel`: filtros de búsqueda disponibles.
- `SearchSummary`: criterios activos y cantidad de resultados.
- `PropertyGallery`: galería principal de imágenes con índice visible y botones Anterior y Siguiente.
- `PropertyInfo`: nombre, ubicación, valoración, descripción y servicios.
- `HostCard`: información resumida del anfitrión con avatar, nombre y antigüedad.
- `BookingCard`: precio por noche, contador de huéspedes y CTA de reserva.
- `PriceBreakdown`: cálculo detallado del importe de la reserva.
- `BookingSummary`: resumen de datos antes y después de la reserva.
- `EmptyState`: estado vacío para búsquedas sin resultados.
- `Footer`: información secundaria y enlaces principales.
- `ErrorState`: presentación de errores recuperables.
- `LoadingState`: indicador visual de carga accesible.
- `AmenityGrid`: cuadrícula reutilizable de servicios con icono y etiqueta.
- `CatalogHeader`: número de resultados y control de ordenación por precio.
- `PropertyMap`: mapa de Leaflet con OpenStreetMap, marcadores y vinculación con las propiedades visibles.
- `DateRangePicker`: campos nativos y funcionales de entrada y salida, sin dependencia externa.
- `BookingCard`: precio, fechas, contador de huéspedes y cálculo total.
- `Breadcrumb`: navegación de retorno o ruta jerárquica actual.

Los componentes deben vivir en archivos independientes dentro de `/components`. Cada componente funcional debe declararse como `const`, sin componentes de clase. Cada componente debe mantenerse aproximadamente dentro de 80 líneas de JSX y lógica; el contenido complejo debe dividirse en componentes propios.

Los componentes deben ser pequeños, reutilizables y coherentes. Los componentes que requieran interacción deben indicar de forma clara sus estados activo, deshabilitado, de error y de carga.

## Comportamiento

### Inicio

- `SearchBar` debe usar `useState` para guardar el texto escrito.
- El texto escrito debe filtrar en tiempo real las tarjetas visibles sin recargar la página.
- La lista visible debe funcionar como estado local y actualizarse con cada pulsación.
- `CategoryList` debe usar `useState` para guardar la categoría activa y aplicar un estilo visual claro al elemento seleccionado.
- La carga inicial debe usar `useEffect`: comenzar con una lista vacía y `loading=true`, simular la disponibilidad con `setTimeout` durante aproximadamente un segundo y, al terminar, asignar los datos y establecer `loading=false`.
- Mientras carga debe mostrarse `LoadingState`.
- `PropertyGrid` debe mostrar una sola columna en móvil y varias columnas a partir de breakpoints mayores.
- Cada `PropertyCard` debe incluir fotografía de reserva, título, precio por noche y valoración con estrellas.

### Catálogo

- `CatalogHeader` debe usar `useState` para guardar el modo Ascendente o Descendente por precio.
- El cambio de orden debe reordenar únicamente la lista mostrada sin perder ni mutar los datos originales.
- Debe reutilizarse exactamente el mismo componente `PropertyCard` usado en la página de inicio.
- En escritorio, `PropertyMap` debe colocarse a la derecha de `PropertyGrid`; en móvil debe colocarse debajo de las tarjetas.
- `PropertyMap` debe cargar Leaflet CSS y Leaflet JavaScript desde sus archivos CDN oficiales.
- Los tiles deben provenir de OpenStreetMap y no debe existir API Key ni variable de entorno para el mapa.
- Cada propiedad debe aportar latitud y longitud válidas y aparecer como marcador.
- El mapa debe funcionar sin biblioteca de componentes ni SDK React externo.

### Detalle de habitación

- Al montarse el componente debe usar `useEffect` y el identificador de la URL para cargar los datos simulados de la habitación.
- La carga debe comenzar sin datos disponibles, mostrar `LoadingState` y completarse mediante `setTimeout`.
- `PropertyGallery` debe usar `useState` para almacenar el índice de la fotografía visible.
- Los botones Anterior y Siguiente deben recorrer el array de fotografías y respetar límites o navegación circular definidos y consistentes.
- La información del anfitrión debe incluir placeholder de avatar, nombre y años como anfitrión.
- `AmenityGrid` debe presentar cada servicio como un par icono + etiqueta.
- `BookingCard` debe usar `useState` para la fecha de entrada, la fecha de salida, el contador de huéspedes y el importe calculado.
- Los campos de fecha deben ser date inputs nativos de HTML, sin librería externa.
- La fecha de salida debe ser posterior a la entrada y el valor mínimo de salida debe actualizarse al seleccionar entrada.
- El total debe calcularse como precio por noche multiplicado por el número de noches válidas.
- El contador debe respetar el mínimo y máximo de la habitación.

### Navegación

- Toda navegación entre páginas debe usar el componente `<Link>` de Next.js.
- Al hacer clic en una tarjeta de la Home o del Catálogo debe navegarse a `/rooms/[id]`.
- La página de detalle debe incluir un botón de volver o `Breadcrumb` que permita regresar al catálogo.
- Nunca se debe usar una etiqueta `<a>` para navegación interna.

- La navegación debe mantenerse entre las páginas principales mediante las rutas de App Router.
- Las búsquedas deben validar destino, fechas y cantidad de huéspedes antes de continuar.
- La fecha de salida debe ser posterior a la fecha de entrada.
- Los filtros deben combinarse sin perder los criterios activos.
- Las tarjetas de propiedad deben llevar al detalle correspondiente mediante el identificador de la propiedad.
- Los datos de una reserva deben validarse antes de mostrar la confirmación.
- Los controles deben usar estados controlados cuando respondan a entrada del usuario.
- Las acciones que modifican datos deben mostrar feedback visual y evitar envíos duplicados.
- Las imágenes deben tener texto alternativo descriptivo y dimensiones reservadas.
- Los estados vacíos, de carga y de error deben estar definidos en cada vista que pueda atravesarlos.
- Los elementos interactivos deben ser accesibles mediante teclado y presentar estados de foco visibles.

## Diseño visual

La referencia visual corresponde a una experiencia móvil de exploración de alojamientos. El diseño debe interpretar su estructura y ritmo, pero presentar una identidad propia sin copiar la marca ni su composición distintiva.

### Lenguaje general

- Interfaz clara, luminosa y centrada en las fotografías de las propiedades.
- Fondo principal blanco o neutro muy claro.
- Color de acento usado con moderación para acciones principales, indicadores activos y estados seleccionados.
- Texto principal oscuro; texto secundario gris con suficiente contraste.
- Bordes ligeros y superficies blancas sin sombras intensas.
- Bordes redondeados moderados en tarjetas, controles e imágenes; mantener una relación visual consistente sin convertir cada sección en una tarjeta.
- Iconos simples y monocromáticos para navegación, filtros y acciones habituales.
- Tipografía legible, compacta y jerárquica, con títulos claramente diferenciados del texto secundario.

### Estructura móvil

- `Navbar` compacta en la parte superior, con buscador, filtros y acciones esenciales accesibles sin ocupar demasiado espacio.
- `SearchBar` debe condensarse en un único control redondeado que permita revisar destino, fechas y huéspedes.
- `CategoryList` se organiza en una fila horizontal desplazable, con icono o símbolo, etiqueta corta y estado activo visible.
- `PropertyGrid` usa una o dos columnas según el ancho disponible y mantiene separación uniforme.
- `PropertyCard` prioriza una imagen grande, seguida por nombre o ubicación, valoración y precio, con acciones secundarias discretas.
- Las secciones de categorías y recomendaciones se separan con títulos cortos y abundante respiración vertical.
- Los filtros se presentan en una fila compacta o panel temporal que no cubra permanentemente el contenido.
- La navegación principal puede permanecer fija en la parte inferior en móvil, pero no debe ocultar botones ni contenido importante.
- `Footer` se coloca al final del contenido y evita competir con la navegación principal.

### Componentes visuales

- Las tarjetas deben tener esquinas moderadamente redondeadas, borde neutro y separación suficiente para distinguir cada propiedad.
- Las imágenes deben ocupar la parte principal de `PropertyCard`, mantener una proporción estable y usar recorte consistente.
- Los controles deben tener altura cómoda para interacción táctil, bordes visibles y estados de foco claros.
- Los botones principales deben destacar con el color de acento y texto contrastante; las acciones secundarias pueden adoptar fondo neutro o borde ligero.
- Las etiquetas de categoría deben mostrar selección mediante color, grosor, borde o indicador inferior sin depender solo del color.
- Los estados de carga deben usar cambios visuales reservados y discretos; los estados vacíos deben mantener el ancho disponible y ofrecer una acción visible.
- Los errores deben usar un tratamiento claro sin competir visualmente con el listado principal.

### Paleta de color

- Blanco o gris neutro muy claro: fondo general y superficies principales.
- Gris oscuro: títulos, datos importantes y texto principal.
- Gris medio: texto secundario, bordes e iconos inactivos.
- Color de acento: acciones principales, selección activa y elementos destacados.
- Estados de feedback: verde discreto para éxito, rojo sobrio para error y ámbar tenue para advertencia.
- La paleta debe mantener contrastes adecuados y evitar grandes superficies saturadas.

### Espaciado y proporciones

- Contenedores con margen lateral pequeño en móvil y mayor en tablet o escritorio.
- Espaciado consistente entre bloques principales y separación menor dentro de cada tarjeta.
- Altura mínima aproximada de 44 px para controles táctiles principales.
- Imágenes con relaciones de aspecto compatibles con el diseño, sin saltos visuales al cargar.
- En móvil se prioriza contenido vertical y ancho completo; en pantallas mayores se amplían los márgenes y se muestran más columnas.
- Los títulos y precios deben evitar saltos bruscos de línea mediante tamaño y ancho controlados.

### Adaptación responsive

- Móvil: una columna principal, categorías horizontales, navegación inferior y controles amplios.
- Tablet: dos columnas de propiedades, más espacio lateral y buscador con campos parcialmente visibles.
- Escritorio: contenedores centrados con tres o más columnas, navegación superior completa y paneles laterales solo cuando aporten utilidad.
- El detalle de propiedad debe pasar de una sola columna móvil a una distribución con contenido principal e reserva lateral en escritorio.
- La navegación inferior móvil debe desaparecer o transformarse en navegación superior al alcanzar el breakpoint correspondiente.
- La galería debe reducirse de varios módulos en escritorio a carrusel horizontal o una imagen principal en móvil.
- Los filtros deben convertirse en panel desplegable en móvil y en panel lateral o barra persistente en tablet y escritorio.
- Los elementos deben mantenerse legibles y no reducir su tamaño de manera excesiva al aumentar el ancho.

## Criterios de calidad

### Diseño

- Diseño responsive para móvil, tablet y escritorio.
- Layout claro y fácil de escanear en pantallas pequeñas y grandes.
- Uso consistente de espaciado, tipografía, bordes y estados visuales mediante Tailwind CSS.
- Contraste suficiente para texto, controles e información secundaria.
- Las imágenes y acciones principales deben mantener una jerarquía visual clara.

### Usabilidad

- El usuario debe entender el propósito de cada control sin texto explicativo excesivo.
- Los mensajes de validación deben aparecer cerca del campo afectado.
- Los estados vacíos deben explicar qué ocurrió y ofrecer una acción útil.
- Los errores deben permitir corregir datos o volver a una vista previa.
- Las acciones principales deben tener nombres explícitos y consistentes.

### Accesibilidad

- Uso correcto de elementos semánticos de HTML.
- Navegación completa con teclado.
- Etiquetas asociadas a todos los campos de formulario.
- Texto alternativo para imágenes informativas.
- Foco visible y orden de lectura lógico.
- Uso adecuado de roles y atributos ARIA solo cuando HTML nativo no sea suficiente.

### Rendimiento

- Uso de `next/image` para imágenes optimizadas.
- Aplicación de carga diferida a imágenes que no sean críticas.
- Evitar renderizados innecesarios y componentes excesivamente complejos.
- Mantener los datos de ejemplo o estados de prueba fuera de la lógica compartida cuando no sean necesarios.
- Evitar dependencias que no estén requeridas por Next.js, React, TypeScript o Tailwind CSS.

### Código

- TypeScript estricto para componentes, propiedades y estados.
- Nombres de componentes y rutas coherentes con este documento.
- Server Components por defecto en Next.js App Router; Client Components solo cuando exista interacción local.
- Archivos y componentes con responsabilidades claras y específicas.
- Todos los componentes deben vivir en `/components`, con un archivo propio por componente.
- Los componentes funcionales deben declararse con `const` y no usar componentes de clase.
- Mantener cada componente aproximadamente por debajo de 80 líneas de JSX y lógica; dividir componentes largos.
- Usar exclusivamente clases de utilidad de Tailwind CSS para los estilos.
- Implementar controles, tarjetas y superficies como componentes propios.
- No usar Shadcn, MUI, Ant Design, Chakra ni otras bibliotecas de componentes preconstruidas.
- No añadir librerías de componentes ni paquetes de formularios, mapas o iconos.
- Leaflet debe integrarse mediante Leaflet CSS y JavaScript desde CDN; no se instalarán paquetes React wrapper ni dependencias adicionales.
- OpenStreetMap se usará como proveedor de tiles sin API Key.
- Se deberán respetar los términos y atribución visual requeridos por OpenStreetMap y Leaflet.
- Toda navegación interna debe usar `<Link>` de Next.js. Nunca usar una etiqueta `<a>` para navegación interna.
- Usar hooks de React solo donde estén definidos en esta especificación: `useState` para entrada, filtros, categoría, ordenación, índice de galería y contador de huéspedes; `useEffect` para carga simulada inicial y carga simulada por identificador.
- Sin datos sensibles ni credenciales dentro del código del cliente.

### Validación

- Las páginas deben representar correctamente los estados normal, vacío, de carga y de error.
- Los formularios deben rechazar entradas incompletas o incompatibles.
- Las rutas dinámicas deben manejar identificadores inexistentes o inválidos.
- La navegación responsive debe preservar la jerarquía y la usabilidad.
- Las imágenes alternativas, los estados de foco y las etiquetas deben revisarse antes de entregar una vista.
- Las rutas `/`, `/catalog` y `/rooms/[id]` deben estar disponibles y enlazadas mediante navegación Next.js.
- Los componentes deben respetar su organización individual dentro de `/components` y el límite aproximado de 80 líneas.
- La búsqueda, categoría activa, ordenación, galería y contador deben conservar su estado mediante `useState`.
- Las cargas simuladas deben conservar estados explícitos de carga y completarse mediante `useEffect` y `setTimeout`.
- Todas las entradas de `properties` deben tener identificador único, coordenadas válidas y ruta de detalle disponible.
- El mapa no requiere registro, factura ni API Key.
- El catálogo y el mapa deben incluir exactamente las habitaciones de los datos compartidos.
- La ruta `/rooms/[id]` debe devolver datos válidos para cada identificador existente y `ErrorState` para identificadores inexistentes.
- Los controles de fecha deben validar entrada, salida, número de noches y estado del cálculo.
