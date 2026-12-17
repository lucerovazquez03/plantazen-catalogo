# Planta Zen - catálogo web

Sitio estático del catálogo real de **Planta Zen** (Colegiales, CABA).  
Portado al diseño original de la marca (HTML/CSS/JS) sobre **Astro** para deploy estático en **GitHub Pages**.

- Repo: `https://github.com/lucerovazquez03/plantazen-catalogo`
- URL esperada (GitHub Pages): `https://lucerovazquez03.github.io/plantazen-catalogo/`

## Qué incluye

- Catálogo real: 18 presentaciones (datos de `src/data/products.ts`, fotos en `public/photos/`).
- Diseño original: hero, buscador, orden, grilla, modal con galería, sección "También disponibles".
- Carrito client-side (agregar/quitar/cantidad, total, persiste en `localStorage`).
- **Enviar pedido por WhatsApp** con mensaje prearmado (producto, maceta, cantidad, precio, total, nombre/entrega).
- Contacto: **solo Instagram + WhatsApp** (sin Facebook).

## Datos reales

- WhatsApp: `11 2350 0656` → `https://wa.me/5491123500656`
- Instagram: `@plantazen.shop` → `https://www.instagram.com/plantazen.shop/`
- Config editable en `src/data/site.ts`.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321/plantazen-catalogo/
npm run build    # genera dist/
npm run preview
```

## Deploy (GitHub Pages)

- Workflow: `.github/workflows/deploy.yml` (GitHub Actions, `withastro/action@v3`).
- `astro.config.mjs` ya configurado para:
  - `site: 'https://lucerovazquez03.github.io'`
  - `base: '/plantazen-catalogo/'`
- En GitHub: **Settings → Pages → Source: GitHub Actions**.
- Push a `main` dispara el deploy.

## Editar catálogo

Editar `src/data/products.ts`:
- `id`: único
- `name`, `pot`, `priceCents` (centavos ARS), `care`, `note`
- `photos`: números de fotos en `public/photos/` (debe existir `N.webp` y `N.jpg`)
- `available`

Fotos: colocar pares `N.jpg` y `N.webp` en `public/photos/`.

## Nota

Sin backend, sin pagos online. El pedido se coordina por WhatsApp.
