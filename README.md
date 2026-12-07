# Nathalie Garcia A. — MAKE IT UNSTOPPABLE.

Sitio de identidad profesional de Nathalie Garcia A.
Dirección de arte: **monografía ejecutiva sobre negro profundo**. Paleta corta (negro, carbón, grafito, platino, blanco mineral y granate como único acento; borgoña y ciruela solo como superficies), una familia tipográfica con eje de anchura y una mono para metadatos. **No se usan cursivas** (lo verifica `tests/style.test.ts`).

## Stack

| Capa | Elección |
| --- | --- |
| Framework | Next.js 16 (App Router, páginas estáticas por idioma) |
| UI | React 19 + TypeScript |
| Estilos | Tailwind CSS 4 con tokens en `src/app/globals.css` |
| Movimiento | Motion (`motion/react`: layout animations, AnimatePresence, layoutId, useScroll/useTransform/useSpring) + GSAP ScrollTrigger (solo para fijar la trayectoria horizontal) + Lenis (smooth scroll) |
| Iconos | Lucide (LinkedIn, WhatsApp y Linktree dibujados en `BrandIcons.tsx` con el mismo trazo; Lucide no incluye marcas) |
| Tipografía | Archivo (variable, con eje de anchura) + IBM Plex Mono (`next/font`, autoalojadas en el build, solo estilo normal) |
| i18n | Rutas `/es` (predeterminado), `/en`, `/it` + `src/proxy.ts`, preferencia guardada en la cookie `NEXT_LOCALE` |

Sin base de datos ni backend: no hay una necesidad funcional para ellos.

## Comandos

```bash
npm install
npm run dev         # desarrollo en http://localhost:3000
npm run check       # TypeScript + ESLint + pruebas unitarias + build
npm run test:e2e    # prueba de navegador (requiere `npm run build`); SCREENSHOTS=1 guarda capturas
```

## Arquitectura

```
src/
├─ app/
│  ├─ [locale]/layout.tsx        # layout raíz por idioma: fuentes, metadatos, JSON-LD Person, navegación y footer
│  ├─ [locale]/page.tsx          # narrativa de la página de inicio
│  ├─ [locale]/work/[slug]/      # páginas individuales de casos de estudio
│  ├─ [locale]/opengraph-image   # imagen Open Graph por idioma
│  ├─ sitemap.ts · robots.ts · icon.svg · globals.css (tokens)
├─ proxy.ts                      # redirige / → /es (o al idioma guardado)
├─ i18n/                         # config de idiomas + diccionarios es/en/it
├─ content/                      # contenidos centralizados: projects.ts, journey.ts, ecosystem.ts
├─ lib/                          # site.ts (contacto, documentos, foto), seo.ts, time.ts
└─ components/
   ├─ nav/        # navegación flotante con botones expandibles, selector de idioma, sección activa
   ├─ sections/   # Hero, Profile, Disciplines, Method, Ecosystem, Projects (+ CasePreview), ValueProposition, Philosophy, AIConnection, Contact, Footer
   ├─ trajectory/ # Trajectory (pin + scrub horizontal con GSAP; carril táctil en móvil) y Chapters (una composición por capítulo)
   ├─ case/       # visual y transición entre proyectos
   ├─ motion/     # Lines y SplitText (text reveal), Reveal (máscaras), SmoothScroll, MotionProvider
   ├─ visuals/    # ProjectVisual (composiciones provisionales hasta tener imágenes reales)
   └─ ui/
tests/            # pruebas unitarias (Vitest)
scripts/smoke.cjs # prueba de navegador (Playwright)
```

Orden de la página (igual al menú): Inicio → Perfil (perfil + tres disciplinas) → Trayectoria → Competencias (metodología + ecosistema) → Proyectos → Filosofía (propuesta de valor, misión/visión/principios, IA) → Contacto.

## Cómo actualizar contenidos

### Textos y traducciones
- Todos los textos de interfaz están en `src/i18n/dictionaries/{es,en,it}.ts`.
- El español define la estructura; TypeScript y `tests/i18n.test.ts` fallan si un idioma tiene claves o elementos de más o de menos.
- `MAKE IT UNSTOPPABLE.` se mantiene en inglés en todos los idiomas.

### Proyectos
1. Edita `src/content/projects.ts`. Cada proyecto tiene `slug`, `type` (`client`, `own`, `professional`, `academic`, `institutional`), categoría, resumen, contexto, desafío, contribución, solución y competencias en los tres idiomas.
2. El orden se controla con el arreglo `order` del mismo archivo; `size` define su lugar en la cuadrícula Bento (`xl`, `lg`, `wide`, `md`, `sm`).
3. Regla editorial: no añadir cifras, resultados, fechas ni cargos no confirmados; los reconocimientos de equipo llevan `teamRecognition: true`.

### Trayectoria y herramientas
- `src/content/journey.ts` (solo MAIA lleva fecha confirmada).
- `src/content/ecosystem.ts` (`status: 'learning'` para formación continua).

## Cómo incorporar fotografías y recursos gráficos

| Recurso | Dónde colocarlo | Qué cambiar |
| --- | --- | --- |
| Retrato profesional (B/N, 4:5, ≥1600 px de alto) | `public/media/profile/` | `profilePhoto` en `src/lib/site.ts` |
| Portada de un proyecto | `public/media/projects/<slug>/cover.jpg` | `media.cover` del proyecto |
| Galería / mockups / proceso | `public/media/projects/<slug>/` | `media.gallery` (con `alt` en es/en/it) |
| Video de proyecto (mp4/webm optimizado) | `public/media/projects/<slug>/` | `media.video` |
| CV y portafolio PDF | `public/documents/` | `documents` en `src/lib/site.ts` |

Mientras no exista una imagen se muestra una composición abstracta provisional; los botones de descarga solo aparecen cuando `documents.cv` o `documents.portfolio` tienen una ruta.

## Despliegue en Vercel

1. Importa el repositorio en Vercel (framework detectado: Next.js; sin configuración adicional).
2. Define `NEXT_PUBLIC_SITE_URL` con el dominio final (p. ej. `https://tudominio.com`) para URLs canónicas, sitemap y Open Graph. Si no existe, se usa el dominio de producción de Vercel.

## Extensiones futuras (no implementadas)

Cualquier integración real de IA (asistente conversacional, generación de contenido) requiere credenciales y costos de API; queda fuera del alcance actual. La sección "Human intelligence × Artificial intelligence" es una visualización, no simula IA.
