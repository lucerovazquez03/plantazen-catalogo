# Planta Zen - Project Doc

## Estado
- **Fecha:** 2026-12-17
- **Estado:** base funcional lista (MVP estático). Pendiente portar el diseño final de la dueña.
- **Stack:** Astro 4 (static output), CSS, JS vanilla. Sin backend/DB/pagos.
- **Deploy target:** GitHub Pages (gratis) vía `.github/workflows/deploy.yml`.

## Decisiones
- Sitio 100% estático (`output: 'static'`) para GitHub Pages/costo cero.
- Catálogo data-driven en `src/data/products.ts` (agregar plantas editando un archivo).
- Config de contacto/redes centralizada en `src/data/site.ts`.
- Carrito client-side (vanilla JS embebido en `index.astro`), persiste en `localStorage` (`plantazen_cart`).
- Checkout = botón que abre WhatsApp con mensaje prearmado (sin pago online, sin integración).
- Redes/contacto: **solo Instagram y WhatsApp** (sin Facebook).
- Imágenes placeholder: Unsplash (reemplazar por fotos reales cuando haya).

## Contacto / redes (reales)
- **WhatsApp:** 11 2350 0656
  - wa.me: `https://wa.me/5491123500656`
  - Número en config (formato API): `5491123500656`
- **Instagram:** `@plantazen.shop`
  - URL: `https://instagram.com/plantazen.shop`

## Cómo agregar un producto
1. Abrir `src/data/products.ts`.
2. Copiar un objeto del array y editar:
   - `id`: único, slug (ej. `potus-limon`)
   - `name`, `price` (ARS, número), `description`, `image` (URL), `category`, `available` (true/false)
3. Guardar y hacer build/deploy.

## Cómo cambiar WhatsApp / Instagram
Editar `src/data/site.ts` (`whatsappNumber`, `instagramHandle`, `instagramUrl`). La UI y el checkout leen de ahí.

## Cómo correr / build
```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/
npm run preview  # sirve dist/
```

## Deploy (GitHub Pages)
- Ajustar `site` y `base` en `astro.config.mjs` al repo real.
- GitHub repo → Settings → Pages → Source: GitHub Actions.
- Push a `main` (workflow: `.github/workflows/deploy.yml`).

## Siguiente paso
- Recibir el **diseño final** de la dueña y portarlo sobre esta base (manteniendo catálogo data-driven, carrito y checkout por WhatsApp, solo IG+WhatsApp).
- Reemplazar fotos placeholder por fotos reales de las plantas.
- Confirmar precios/nombres/stock reales.
