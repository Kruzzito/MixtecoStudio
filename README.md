# 🌿 Mixteco Studio — Sitio Web SPA

[![Ver en línea](https://img.shields.io/badge/Ver%20en%20l%C3%ADnea-mixteco--studio--02025.web.app-16B55A?style=for-the-badge)](https://mixteco-studio-02025.web.app)
![Estado](https://img.shields.io/badge/Estado-Activo-0EA5E9?style=for-the-badge)
![Licencia](https://img.shields.io/badge/Licencia-Propietaria%20%2F%20Uso%20Restringido-D97706?style=for-the-badge)

> **🔗 [Ver en línea](https://mixteco-studio-02025.web.app)**

Aplicación web **Single Page Application (SPA)** sin dependencias de *build* para **Mixteco Studio**, diseñada para presentar el estudio, su catálogo de proyectos, su blog técnico con artículos encapsulados, información de autores/fundador, donaciones SPEI y canales de contacto.

---

## ✨ Características principales

- 🧭 **Ruteo SPA con History API:** navegación fluida sin recargas y respaldo en `404.html` para rutas profundas y subdirectorios.
- 🎨 **Sistema de diseño y temas:** *design tokens* en CSS con modo claro/oscuro persistente, tipografías personalizadas y fondo con partículas.
- 📦 **Catálogo de proyectos:** filtros por categoría, carrusel de destacados y modal compartido de ficha técnica con galerías y *fallbacks* de imágenes.
- 📝 **Blog modular:** índice en `data/blog.json`, carga de artículos individuales por `idPost`, CSS encapsulado por publicación, búsqueda incremental y modal de lectura.
- 👤 **Autores y perfil unificado:** modal de autor/fundador (`authors`) integrado con el blog y la sección *Nosotros*.
- 🔍 **SEO dinámico:** gestión de `title`, `description`, `canonical`, Open Graph, Twitter Cards y datos estructurados `JSON-LD` (`seo.js`), además de `robots.txt` y `sitemap.xml`.
- 💌 **Contacto multicanal:** pestañas para envío vía Web3Forms y acceso directo a WhatsApp.
- 💚 **Donaciones SPEI:** botón flotante (FAB) con ocultamiento automático al abrir posts y modal con CLABE y QR.

---

## 🗂️ Estructura del proyecto

```text
mixteco-studio/
├── 404.html                  # Respaldo de rutas para hosting estático
├── index.html                # Shell principal y metaetiquetas SEO base
├── robots.txt                # Directivas para rastreadores
├── sitemap.xml               # Mapa del sitio
├── css/                      # Tokens, base, layout y componentes globales
├── data/                     # Catálogos y artículos en JSON (site.json, blog.json, proyectos.json, authors.json, post/*)
└── js/
    ├── main.js               # Arranque, metadatos, router y SEO por ruta
    ├── router.js             # Enrutador basado en History API
    ├── seo.js                # Metadatos dinámicos y JSON-LD
    ├── state.js              # Estado global, caché JSON y utilidades
    ├── theme.js              # Alternancia de tema claro/oscuro
    ├── particles.js          # Lienzo animado de fondo
    ├── services/             # Carga y normalización de posts
    ├── components/           # Header, menú, footer, donation, projectModal, postCard, postModal, authors
    └── views/                # Home, Projects, Blog, About, Contact, NotFound
