# jeff.gt — Frontend

Frontend de **jeff.gt**, construido con Astro.

Este proyecto contiene toda la estructura visual del sitio: layouts, páginas, componentes reutilizables, scripts de interacción y estilos globales.

---

## 📁 Estructura del Proyecto

```bash
src/
│
├── components/
│   ├── Aside
│   ├── Menu
│   ├── TestimonialsSlider
│   └── ...
│
├── layouts/
│   ├── BaseLayout.astro
│   └── EmptyLayout.astro
│
├── pages/
│   ├── 404.astro
│   ├── index.astro
│   ├── resume.astro
│   └── projects/
│
├── scripts/
│   ├── contact-button.js
│   ├── main.js
│   ├── photoswipe.js
│   └── swiper.js
│
└── styles/
    └── (global styles, variables, utilities, etc.)
```

---

## 🧩 Descripción de Carpetas

### `src/components`
Componentes reutilizables del sitio como:
- Aside
- Menu
- Slider de testimonios
- Otros bloques UI modulares

---

### `src/layouts`
Layouts base de la aplicación:

- **BaseLayout** → Layout principal usado en la mayoría de páginas.

---

### `src/pages`
Páginas del sitio:

- `index.astro` → Home
- `resume.astro` → Currículum
- `404.astro` → Página de error
- `projects/` → Proyectos individuales

Astro genera automáticamente las rutas basadas en esta estructura.

---

### `src/scripts`
Scripts personalizados para interacción:

- Botón flotante de contacto
- `main.js` con lógica general
- Integración de **PhotoSwipe** para galerías
- Integración de **Swiper** para sliders

---

### `src/styles`
Estilos globales, variables, configuración visual y utilidades.

---

## 🚀 Comandos

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

---

## 🛠️ Tecnologías

- Astro
- JavaScript
- Swiper
- PhotoSwipe
- CSS personalizado

---

## 📦 Build

El build de producción se genera en:

```
/dist
```

Este directorio es el que debe desplegarse en producción.

---

## 👨‍💻 Autor

Jefferson Bol  
https://jeff.gt