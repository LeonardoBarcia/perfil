# Portfolio personal – Leonardo Barcia

Portfolio web de **Leonardo Barcia**, Desarrollador Backend Junior en formación (Java, Spring Boot, C#, .NET).
Presenta el perfil profesional, el stack técnico organizado por nivel de uso y los proyectos académicos y personales.

**Demo:** https://mi-portfolio-leonardo.netlify.app/

## Tecnologías

HTML5, CSS3 y JavaScript sin frameworks. Sin dependencias de runtime: no usa Font Awesome ni librerías de animación.
El formulario de contacto envía correo con EmailJS.

## Estructura

| Archivo | Descripción |
| --- | --- |
| `index.html` | Página única: inicio, sobre mí, stack, proyectos, enfoque backend y contacto |
| `css/style.css` | Estilos, variables de tema claro y oscuro y diseño responsive |
| `js/app.js` | Cambio de tema, menú móvil y formulario de contacto |
| `img/` | Foto de perfil e imagen de vista previa (`og-image.png`) |
| `robots.txt`, `sitemap.xml`, `site.webmanifest` | SEO básico y metadatos |

## Cómo actualizar el contenido

- **Proyectos:** cada proyecto es un `<article class="project">` en `index.html`. Los comentarios `TODO` marcan qué completar (URL del repositorio, capturas, información a confirmar). Buscarlos con `grep -n TODO index.html`.
- **Stack:** cada área es un `<article class="stack-group">`. La clase `level-main`, `level-applied` o `level-extra` define el nivel.
- **Colores:** variables al inicio de `css/style.css`.

## Desarrollo local

Es un sitio estático: alcanza con abrir `index.html` o usar cualquier servidor estático.
Opcionalmente, `npm install` y `npm start` levantan el servidor de desarrollo de Webpack.

## Contacto

- Email: barcialeonardoexequiel@gmail.com
- LinkedIn: https://www.linkedin.com/in/leonardo-barcia-32747b230/
- GitHub: https://github.com/Barcia-Leonardo

## Licencia

MIT. Ver `LICENSE.txt`.
