# CLAUDE.md: sitio web de Dolly Torres (dolly.realtor)

Este archivo le da a Claude Code el contexto del proyecto. Mantenlo corto y actualizado: si una decisión cambia, cámbiala aquí.

## Proyecto

Sitio web nuevo, construido desde cero en Astro, para **Dolly Torres**, real estate agent y broker, fundadora y corredora de **The Elite KY Homes** (2018). Reemplaza al sitio actual https://dolly.realtor/ (WordPress + Elementor).

> **REGLA DE ORO: el nombre es siempre "Dolly Torres".** Nunca "Dolly López" ni "Dolly Lopez", en ningún texto, alt, meta, JSON-LD, testimonio ni traducción. Si copias contenido del sitio actual (que usa "Dolly López"), cámbialo a "Dolly Torres". Usa siempre `site.name` de `src/data/site.ts`, nunca el nombre escrito a mano. Antes de terminar cualquier tarea, verifica con `grep -rni "l[oó]pez" src/ public/` que no aparezca.

- **Mercados:** principalmente **Florida** (Tampa y Brandon, Miami, Jacksonville, Orlando, Sarasota) y **Kentucky** (Louisville). Oficina en Lutz, FL.
- **Idiomas:** el sitio actual es principalmente en **español**, con versión en inglés. Testimonios en ambos idiomas.
- **Clientes:** compradores y vendedores, con una "Luxury Collection" para influencers, artistas, profesionales exitosos, políticos e inversionistas internacionales, donde la discreción importa.
- **Experiencia:** más de 8 años en real estate.
- **Reconocimientos:** 100 hispanos más influyentes de Kentucky; experta invitada en el programa "American Dream" (Louisville); Way to Go Woman (Today's Woman, 2019); 20 jóvenes líderes de Louisville (YPAL y Louisville Business First, 2019); Top Producer (Real Producers, 2020); Rockstar Real Estate Agent (TOPS Louisville, 2021); "An Inspiration" (Today's Woman, 2021); Marquis Who's Who (2021); 20 People to Know in Real Estate (Louisville Business First, 2022).
- **Objetivo del sitio:** generar leads (compradores, vendedores, valoraciones, citas), reforzar su marca personal de lujo y posicionar en SEO local.
- **Tono:** elegante, cálido, confiable y cercano. Nada de lenguaje genérico de "agencia". Primera persona de Dolly cuando sea bio o mensaje personal.

### Datos de contacto (del sitio actual, 9 de octubre de 2026)

- Teléfono: 813-696-3606
- Email: dolly@elitekyhomes.com
- Oficina: 266 Crystal Grove Blvd., Lutz, FL 33548
- Horario: lunes a viernes, 9:00 a. m. a 5:00 p. m.
- Facebook: https://www.facebook.com/RealtorDollyTorres
- Instagram: `TODO:` confirmar la cuenta a nombre de Dolly Torres (la actual usa otro nombre)
- YouTube: https://www.youtube.com/@RealtorDolly

> Pendientes de confirmar antes de publicar: números de licencia en FL y KY, correduría responsable en Florida, si se menciona el rol hipotecario (requiere NMLS) y si habrá búsqueda IDX (el sitio actual no tiene). **Nunca inventes estos datos**: usa un `TODO:` visible en `src/data/site.ts`.

### Sitio actual (referencia para migrar)

- **Plataforma:** WordPress + Elementor. Analítica con Google Tag Manager (`GTM-KZXL86J5`).
- **CRM:** citas y formularios embebidos desde `link.crmvo.com` (widget de booking y formularios de leads). Mantener esa integración salvo que se decida otra cosa.
- **Páginas y slugs:** `/nosotros/`, `/clientes/`, `/luxury-collection/` (con anclas `#influencer`, `#artista`, `#profesionales`, `#politicos`), `/vendedores/`, `/compradores/`, `/valoracion-de-casa/`, `/propiedades-vip/` (lista VIP por email, sin listados), `/agendar-cita/` y versión en inglés (la URL vieja en inglés solo se usa como origen de una redirección 301 a `/en/`).
- **Home actual:** "El Hogar Perfecto. Encuéntralo con un equipo de lujo de La Florida", CTAs "Compra conmigo" y "Vende conmigo", ciudades (Tampa, Miami, Kentucky, Jacksonville, Orlando, Sarasota), testimonios y videos de YouTube.
- **Redirecciones:** conservar los slugs en español o crear redirecciones 301 desde cada URL vieja para no perder SEO.
- No hay texto legal ni licencias en el footer actual: el sitio nuevo debe agregarlo (ver Cumplimiento).

## Stack

| Área | Elección |
|------|----------|
| Framework | **Astro 6**, la versión que trae Verdict (salida estática; adaptador de Vercel solo para endpoints/acciones). Subir a Astro 7 es una tarea aparte |
| Lenguaje | **TypeScript** en modo `strict` |
| Estilos | **Tailwind CSS** (la configuración que trae Verdict), tokens de diseño en `src/styles/global.css` |
| Plantilla base | **Verdict** (Shadcnblocks, versión Astro), adaptada al 100 % a inmobiliaria. Plan completo en `plantillas-brainstorm.md`, sección 5 |
| Componentes UI | **shadcn/ui** (React) tal como vienen en Verdict; los nuevos se agregan con el CLI de shadcn |
| Contenido | **Astro Content Collections** (Markdown/MDX + esquemas Zod) |
| i18n | i18n nativo de Astro: `es` por defecto en `/` (como el sitio actual), `en` en `/en/` |
| Imágenes | `astro:assets` (`<Image />` / `<Picture />`), AVIF/WebP |
| Interactividad | Islas de **React** solo donde hay interacción (carrusel, galería, formularios, filtros), con `client:visible` o `client:idle`. Lo estático va en `.astro` |
| Formularios y citas | Widgets del CRM actual (`link.crmvo.com`) para citas y leads; **Astro Actions** + **Resend** solo para formularios propios que el CRM no cubra |
| Iconos | Lucide (`lucide-react` en islas, el mismo set en `.astro`) |
| SEO | `@astrojs/sitemap`, metas por página, JSON-LD `RealEstateAgent` / `Residence` |
| Analítica | Google Tag Manager con el contenedor actual (`GTM-KZXL86J5`) |
| Hosting | **Vercel** |
| Gestor de paquetes | **pnpm** |
| Calidad | Prettier (+ `prettier-plugin-astro`, `prettier-plugin-tailwindcss`), ESLint (`eslint-plugin-astro`), `astro check` |
| Pruebas | **Playwright** para pruebas de humo (navegación, formularios, ambos idiomas) |

Si quieres cambiar alguna elección, actualiza esta tabla primero.

## Comandos

```bash
pnpm install          # dependencias
pnpm dev              # servidor local en http://localhost:4321
pnpm build            # build de producción
pnpm preview          # sirve el build
pnpm check            # astro check (tipos y diagnósticos)
pnpm lint             # eslint
pnpm format           # prettier --write .
pnpm test:e2e         # playwright
```

Antes de dar una tarea por terminada: `pnpm check && pnpm lint && pnpm build` sin errores.

## Estructura

```
src/
  components/        # .astro reutilizables (sections/, property/) y ui/ de shadcn (React)
  content/           # colecciones: properties, neighborhoods, testimonials, posts, faqs
  content.config.ts  # esquemas Zod de las colecciones
  data/site.ts       # datos de Dolly: contacto, licencias, redes, premios (fuente única)
  i18n/              # diccionarios ui.en.ts / ui.es.ts y helpers t() / getLocalizedPath()
  layouts/           # BaseLayout (SEO, JSON-LD, header, footer), PropertyLayout
  pages/             # rutas en español (idioma por defecto)
  pages/en/          # rutas en inglés
  styles/global.css  # Tailwind + tokens de Verdict
public/              # favicon, logos, robots.txt
```

## Adaptación de Verdict

Verdict es una plantilla para abogados. Todo su contenido legal se reemplaza; su diseño y componentes se conservan.

- **Se reetiqueta:** cifras → casas vendidas y volumen; reseñas → Google, Zillow, Realtor.com; áreas de práctica → servicios; casos de éxito → propiedades vendidas; proceso en 5 pasos → cómo compramos/vendemos; socios → Dolly y su equipo; premios, FAQ, blog y contacto se mantienen con contenido de Dolly.
- **Se construye encima:** propiedades (listado filtrable y detalle con galería), barrios por mercado, valoración "What's my home worth?", búsqueda IDX, Private & Off-Market, i18n EN/ES y footer de cumplimiento.
- **Regla de oro:** cada página nueva reutiliza primero los componentes y patrones de Verdict (tarjetas, secciones, layout de detalle de caso, formularios) para que se vea igual de premium. Solo crea un componente nuevo si no hay uno equivalente.
- Elimina páginas, textos e imágenes de abogados que queden sin uso (por ejemplo "conflict check", Avvo, Martindale).

## Páginas previstas

- Home: hero con Dolly, cifras, propiedades destacadas, mercados, testimonios, premios, CTA.
- About: bio, premios, prensa, valores.
- Buy / Comprar y Sell / Vender (con valoración "What's my home worth?").
- Properties: destacadas y vendidas, con detalle y galería.
- Áreas: guías por ciudad (Tampa, Miami, Jacksonville, Orlando, Sarasota, Louisville) y por barrio.
- Search: búsqueda MLS vía widget IDX.
- Luxury Collection: una sección por tipo de cliente (influencers, artistas, profesionales, políticos, inversionistas internacionales) con contacto discreto.
- Lista VIP de propiedades y Agendar cita (widgets del CRM).
- Blog / Recursos, FAQ, Contact, páginas legales (privacidad, accesibilidad, Fair Housing).

## Contenido (Content Collections)

- `properties`: `title`, `slug`, `status` (`active` | `pending` | `sold` | `off-market`), `price`, `market` (`tampa` | `miami` | `jacksonville` | `orlando` | `sarasota` | `louisville`), `neighborhood`, `beds`, `baths`, `sqft`, `images`, `videoUrl?`, `featured`, `lang`.
- `neighborhoods`: `name`, `market`, `summary`, `heroImage`, `highlights`, `lang`.
- `testimonials`: `author`, `quote`, `source` (Google, Zillow, etc.), `rating`, `lang`.
- `posts`: blog bilingüe.
- `faqs`: preguntas por idioma.

Cada entrada en español vive junto a su par en inglés y comparte `translationKey` para enlazar ambas versiones (hreflang y selector de idioma).

## Convenciones

- Componentes en PascalCase (`PropertyCard.astro`), utilidades en camelCase.
- Ningún texto de UI fijo en componentes: todo pasa por `t()` con claves en `src/i18n/`.
- Toda página nueva existe en `es` y `en`. Si falta la traducción, deja `TODO(en):` y avísalo.
- Usa los tokens de diseño de Verdict (colores, fuentes, espaciado) y las variantes de shadcn/ui, no valores arbitrarios de Tailwind.
- Imágenes siempre con `astro:assets`, con `alt` descriptivo en ambos idiomas.
- Prefiere HTML semántico y componentes Astro antes que añadir dependencias; usa React solo en islas interactivas. Pide confirmación antes de instalar paquetes nuevos.
- Commits pequeños en inglés con formato Conventional Commits (`feat:`, `fix:`, `content:`).

## Requisitos de calidad

- Lighthouse en móvil: 95+ en Performance, Accessibility, Best Practices y SEO.
- Accesibilidad WCAG 2.2 AA: contraste, foco visible, formularios etiquetados, navegación por teclado.
- Mobile first: la mayoría del tráfico llega desde Instagram, Facebook y Google en el teléfono.
- Cada página con `title`, `description`, Open Graph, `canonical` y `hreflang` en/es.

## Cumplimiento inmobiliario

- Footer en todas las páginas: nombre de la correduría, licencias de FL y KY, logo y texto de **Equal Housing Opportunity**.
- Respetar las reglas de publicidad del Florida DBPR / FREC y de la Kentucky Real Estate Commission (KREC): la correduría debe verse claramente.
- Los listados del IDX muestran los avisos legales y atribución que exija cada MLS. No copiar listados del MLS a mano en las colecciones.
- Si se menciona el servicio hipotecario, incluir el NMLS correspondiente y separarlo claramente del servicio inmobiliario.
- Formularios con aviso de privacidad y consentimiento para contacto (TCPA) cuando se pida teléfono.

## Herramientas para Claude Code

MCP recomendados (ejecutar una vez en el repo):

```bash
claude mcp add --transport http astro-docs https://mcp.docs.astro.build/mcp
claude mcp add playwright -- npx @playwright/mcp@latest
```

- **astro-docs**: consulta la documentación actual de Astro antes de usar una API; Astro cambia rápido y no conviene fiarse de la memoria.
- **playwright**: abre el sitio local, revisa diseño en móvil y escritorio, y prueba formularios.
- **shadcn**: busca y agrega componentes y bloques de shadcn/ui (`claude mcp add shadcn -- npx shadcn@latest mcp`). Si tienes Shadcnblocks Premium, configura su registro para poder traer bloques de otras plantillas.

## Fuera de alcance por ahora

- Construir un buscador MLS propio (se usa el widget IDX).
- Área de clientes con login.
- CMS editable por Dolly (evaluarlo después).
- Subir de Astro 6 a Astro 7 (hacerlo cuando el sitio ya funcione, en una rama aparte).
