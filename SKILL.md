---
name: edm-fan-tribute
description: Skill para desarrollar y mantener el sitio web de FAN TRIBUTE — eventos tributo de música electrónica EDM. Actívalo cuando el usuario pida modificar el sitio, agregar eventos, actualizar artistas, ajustar estilos o crear secciones nuevas para este proyecto. El proyecto usa HTML5, CSS3 y JavaScript puro con glassmorphism, animaciones AOS, partículas canvas y paleta #050816 / #00E5FF / #8A2BE2 / #FF008C.
---

## Contexto del Proyecto

FAN TRIBUTE es un sitio web para una organización de eventos tributo EDM (música electrónica de baile) en Colombia. Construido en HTML5 + CSS3 + JavaScript puro — sin frameworks.

## Archivos del Proyecto

- `index.html` — estructura completa del sitio (página única con secciones)
- `style.css` — estilos, glassmorphism, animaciones, responsive
- `script.js` — navbar scroll, countdown timers, carrusel CSS, partículas canvas, AOS, FAQ, tabs de políticas

## Paleta de Colores

- Fondo: `#050816`
- Primario (cyan): `#00E5FF`
- Secundario (púrpura): `#8A2BE2`
- Acento (magenta): `#FF008C`
- Texto: blanco (`#ffffff`)

## Tipografía

- Display/títulos: `Orbitron` (Google Fonts)
- Cuerpo: `Exo 2` (Google Fonts)

## Secciones del Sitio

1. **Navbar** — fijo, transparente → sólido al hacer scroll, hamburger en mobile
2. **Hero** (`#home`) — pantalla completa, partículas canvas, overlay gradiente
3. **¿Por qué FAN TRIBUTE?** — 4 cards glassmorphism con íconos emoji
4. **Próximos Eventos** (`#proximos-eventos`) — cards con imagen, DJ, ciudad, fecha, hora, lugar, botón
5. **Artistas Homenajeados** (`#artistas`) — carrusel CSS infinito (sin JS), 18 artistas duplicados
6. **Redes Sociales** — Instagram, TikTok, Spotify con cards de color temático
7. **Nosotros** (`#nosotros`) — manifiesto emocional en card glass
8. **Entradas** (`#entradas`) — cards con countdown regresivo + sección FAQ acordeón
9. **Contacto** (`#contacto`) — formulario de contacto + card de suscripción
10. **Políticas** (`#politicas`) — 3 tabs: Términos, Seguridad, Privacidad
11. **Footer** — logo, tagline, redes, contacto, enlaces rápidos, newsletter

## Convenciones de Código

- Variables CSS en `:root` para todos los colores, radios y transiciones
- Glassmorphism: `background: rgba(255,255,255,0.05); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.1);`
- Glow cyan: `box-shadow: 0 0 30px rgba(0,229,255,0.3);`
- Glow magenta: `box-shadow: 0 0 30px rgba(255,0,140,0.3);`
- Gradiente de texto: `background: linear-gradient(135deg, #00E5FF, #8A2BE2); -webkit-background-clip: text; -webkit-text-fill-color: transparent;`
- AOS en elementos: `data-aos="fade-up"` con `data-aos-delay` en múltiplos de 100ms
- Imágenes placeholder: `https://picsum.photos/seed/<nombre>/<w>/<h>`

## Al Agregar un Evento

Copiar la estructura `.event-card.glass-card` en `#proximos-eventos` y `.ticket-card.glass-card` en `#entradas`. Campos requeridos: imagen (seed picsum), nombre del evento, DJ homenajeado, ciudad, fecha, hora, lugar. Para el countdown: `data-date="YYYY-MM-DDTHH:MM:SS"` en el div `.countdown`.

## Al Agregar un Artista al Carrusel

Agregar el bloque `.artist-card` dentro de `.artists-carousel`. Duplicar también al final del carrusel para mantener el loop infinito (el carrusel tiene 2 copias del mismo set de artistas — la animación CSS hace `translateX(-50%)`).
