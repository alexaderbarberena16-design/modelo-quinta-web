# Modelo Quinta Web — plantilla demo

Plantilla demo comercial para mostrar a dueños de quintas, fincas y casas de
playa en Nicaragua. Muestra una propiedad ficticia (**Quinta El Mirador**) con
portada, espacios, galería, ubicación y reservas por WhatsApp.

Las fotos actuales son de muestra y se mantienen hasta que el cliente entregue
las suyas.

## Cómo personalizarla (1 solo archivo)

Todo lo variable vive en `src/config/quintaConfig.ts`:

- `nombre` / `nombreLineas` — nombre de la propiedad
- `eslogan` — subtítulo de portada
- `ubicacion` y `maps` — texto y enlace de Google Maps
- `telefono` — teléfono visible (vacío = oculto)
- `whatsapp` — número con código de país, sin `+` ni espacios
- `mensajeWhatsapp` — mensaje que llega al tocar los botones de reserva
- `sitioUrl` — URL oficial (etiquetas `og:url` / `og:image`)
- `avisoDemo` — barra de aviso de demostración
- `seo` — título y descripción de la pestaña y de la vista previa al compartir

> **Configurado:** `whatsapp` = `50585830712` (número real del demo) y
> `telefono` = `+505 8583 0712`. Pon `telefono: ""` si quieres ocultar el
> enlace de llamada y dejar solo el botón de WhatsApp.

## Desarrollo

Requiere Node.js y npm.

```sh
npm i
npm run dev
```

## Scripts

- `npm run dev` — servidor de desarrollo
- `npm run build` — build de producción
- `npm run preview` — previsualizar el build
- `npm run lint` — ESLint
- `npm run format` — Prettier
- `npm test` — pruebas con Vitest

## Estructura

- `src/config/quintaConfig.ts` — datos de la propiedad y textos SEO
- `src/routes/index.tsx` — página principal (portada, espacios, galería, contacto)
- `src/routes/__root.tsx` — layout raíz, metadatos y errores
- `src/components/ui/` — componentes shadcn/ui
- `src/assets/photos/` — fotos del sitio (16 imágenes optimizadas)
- `public/` — favicon, iconos, `og-quinta.jpg` y `robots.txt`

## Publicación (Vercel)

```sh
npm run build
npx vercel deploy --prebuilt --prod
```

El build usa el preset `vercel` de Nitro (ver `vite.config.ts`), por lo que el
resultado queda en `.vercel/output`.

## Stack

TanStack Start, TypeScript, React, Tailwind CSS.
