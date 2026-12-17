# Planta Zen - web

Sitio estático de catálogo para **Planta Zen** (CABA, Argentina).  
Stack: [Astro](https://astro.build) (static) + CSS + JS vanilla para el carrito.  
Sin backend, sin base de datos, sin pagos online.

## Qué hace

- Catálogo de plantas (data-driven).
- Carrito en el navegador (agregar/quitar/cantidad, persiste en `localStorage`).
- Botón **"Enviar pedido por WhatsApp"** que abre WhatsApp con el mensaje prearmado (productos, cantidades, precios, total).
- Contacto/redes: **solo Instagram y WhatsApp**.

## Datos reales configurados

- WhatsApp: `11 2350 0656` (link: `https://wa.me/5491123500656`)
- Instagram: `@plantazen.shop` (`https://instagram.com/plantazen.shop`)

> Se pueden cambiar en `src/data/site.ts`.

## Requisitos

- Node.js 18+ (probado con Node 20+)
- npm

## Correr en local

```bash
npm install
npm run dev
```

Abrí `http://localhost:4321/plantazen-web/` (o la URL que muestre Astro).

## Build

```bash
npm run build
npm run preview   # opcional, para ver el build local
```

La salida estática queda en `dist/`.

## Deploy a GitHub Pages

El repo incluye un workflow en `.github/workflows/deploy.yml` (Astro oficial).

1. Subí el proyecto a un repo de GitHub (rama `main`).
2. En GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Ajustá `astro.config.mjs` con los datos reales del repo:
   ```js
   export default defineConfig({
     output: 'static',
     site: 'https://<TU_USUARIO>.github.io',
     base: '/<NOMBRE_DEL_REPO>/',   // ej: '/plantazen-web/'
   });
   ```
4. Hacé push a `main`. El workflow construye y publica.

> Si usás dominio propio o un site `usuario.github.io` (sin subcarpeta), podés quitar `base` o poner `base: '/'` y ajustar `site`.

## Cómo editar contenido

### Datos del sitio (WhatsApp / Instagram / nombre)
Editar `src/data/site.ts`:
- `whatsappNumber`: formato internacional sin `+` ni espacios (ej. `5491123500656`).
- `instagramHandle` y `instagramUrl`.
- nombre, tagline, ciudad, moneda.

### Agregar / editar plantas
Editar `src/data/products.ts`. Cada producto tiene:

```ts
{
  id: 'monstera-deliciosa',      // único, en minúsculas y guiones
  name: 'Monstera Deliciosa',
  price: 25000,                    // ARS (número)
  description: 'Descripción corta.',
  image: 'https://...jpg',         // URL de imagen (Unsplash o propia)
  category: 'Interior',
  available: true,                 // false = muestra "Sin stock"
}
```

Para agregar una planta: copiar un objeto, cambiar `id` y los datos.

### Imágenes
Por ahora se usan imágenes de Unsplash como placeholders. Para usar imágenes propias:
- ponerlas en `public/images/` y referenciarlas como `/plantazen-web/images/nombre.jpg` (respetando `base`), o
- usar URLs absolutas.

## Estructura

```
src/
  data/
    site.ts        # config (WhatsApp, Instagram, nombre)
    products.ts    # catálogo de plantas
  layouts/
    Layout.astro   # layout base + meta/fonts
  pages/
    index.astro    # página principal + carrito (JS)
  styles/
    global.css     # estilos
public/
  favicon.svg
.github/workflows/deploy.yml
```

## Notas

- El carrito guarda en `localStorage` (clave `plantazen_cart`).
- El mensaje de WhatsApp se arma en el cliente y se abre con `wa.me`.
- No hay pagos automáticos: el cierre se coordina por WhatsApp.
- Próximo paso: portar el diseño final que envíe la dueña sobre esta base.
