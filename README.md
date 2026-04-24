# Dashboard de Productos

Prueba técnica frontend — catálogo de productos e-commerce.

## Demo rápida

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

---

## Stack tecnológico

| Vue 3 | 3.5 | Framework UI (Composition API) |
| TypeScript | 6.0 | Tipado estático en toda la app |
| Pinia | 3.0 | Estado global |
| Vue Router | 5.0 | Navegación SPA |
| Vite | 8.0 |
| FakeStore API | — | Fuente de datos pública |


---

## Funcionalidades

- **Listado de productos** — grid responsivo con hasta 7+ columnas en pantallas grandes
- **Búsqueda por nombre** — input con debounce, filtrado en memoria (store)
- **Filtro por categoría** — dropdown con traducción al español de las categorías
- **Paginación** — 8 productos por página
- **Vista de detalle** — página dedicada por producto con imagen, descripción, rating y precio
- **Skeleton loading** — animación mientras cargan los datos
- **Estado vacío** — mensaje cuando no hay resultados con los filtros activos
- **Estado de error** — banner con botón de reintento si la API falla

---

## Arquitectura y decisiones de diseño

### Estructura de carpetas

```
src/
├── types/
│   └── product.ts          # Interfaz Product — única fuente del modelo
├── services/
│   └── api.ts              # Capa de acceso a datos
│   └── products.ts         # Estado global: productos, filtros, paginación
├── utils/
│   └── categories.ts       # Traducción de categorías inglés → español
├── components/
│   ├── SearchBar.vue       # Input con debounce interno
│   ├── CategoryFilter.vue  # Select de categorías
│   ├── ProductCard.vue     # Tarjeta de producto
│   ├── ProductGrid.vue     # Grid + skeleton + estado vacío
│   └── Pagination.vue      # Navegación de páginas
├── views/
│   ├── DashboardView.vue   # Vista principal
│   └── ProductDetailView.vue # Vista de detalle — carga por ID de ruta
├── router/
│   └── index.ts            # Rutas: / y /products/:id
├── App.vue                 # Layout global
└── assets/
    └── main.css            # Variables CSS
```

### Fuente de datos — FakeStore API

Se eligió [fakestoreapi.com](https://fakestoreapi.com) porque provee productos reales con imágenes, precios, categorías y ratings sin necesidad de configuración ni autenticación.

```
GET /products           → todos los productos (20 items)
GET /products/:id       → producto individual
GET /products/categories → lista de categorías
```

Los 20 productos se cargan en una sola petición al montar el dashboard. El filtrado, búsqueda y paginación se procesan **en memoria** (client-side), lo que elimina latencia en cada interacción.

### Store Pinia — setup store

Se usa la sintaxis de **setup store** Composition API en lugar de la sintaxis de opciones, por tres razones:

1. `filteredProducts` y `paginatedProducts` son `computed` reactivos — se recalculan automáticamente cuando cambia la búsqueda, la categoría o la página, sin lógica manual
2. Las acciones `setSearch`, `setCategory` y `setPage` resetean `currentPage` a 1 para evitar páginas vacías al cambiar filtros
3. La carga inicial hace `Promise.all([getAll(), getCategories()])` — ambas peticiones en paralelo



### Debounce en SearchBar

El debounce vive en el componente `SearchBar`, no en el store. Esto mantiene la lógica de negocio limpia y delega el comportamiento al componente que lo necesita:

```ts
function onInput() {
  clearTimeout(timer)
  timer = setTimeout(() => emit('search', query.value), 350)
}
```

### Lazy loading de la vista de detalle

`ProductDetailView` el detalle solo se descarga la primera vez que el usuario navega a esa ruta.

```ts
{
  path: '/products/:id',
  component: () => import('../views/ProductDetailView.vue'),
}
```


### CSS sin frameworks

Todo el diseño usa **custom properties CSS** definidas en `main.css`:

```css
:root {
  --color-primary: #4f46e5;
  --color-bg: #f9fafb;
  --color-surface: #ffffff;
  --color-border: #e5e7eb;
  --color-text: #111827;
  --color-text-muted: #6b7280;
  --shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.1);
  --radius: 8px;
  --radius-lg: 12px;
}
```

## Comandos

```bash
npm run dev          # Servidor de desarrollo con HMR
npm run build        # Build de producción
npm run type-check   # Verificación de tipos con vue-tsc
npm run format       # Formateo con Prettier
```

---

## Configuración del editor (VS Code)

Para que el servidor TypeScript del editor resuelva correctamente los alias `@/` y los tipos de componentes `.vue`, el proyecto incluye en `.vscode/settings.json`:

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "vue.server.hybridMode": true
}
```

Requiere la extensión **Vue - Official** (Volar). Sin ella, el editor puede mostrar falsos errores de tipos aunque `vue-tsc` compile limpio.
