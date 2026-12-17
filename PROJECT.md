# Planta Zen - Project Doc

## Estado
- **Fecha:** 2026-12-17
- **Estado:** diseño real portado a Astro + carrito/WhatsApp integrado + build OK. **Commit local listo; push a GitHub pendiente por falta de auth de gh/git en este entorno.**
- **Repo destino:** https://github.com/lucerovazquez03/plantazen-catalogo (público)
- **URL esperada (Pages):** https://lucerovazquez03.github.io/plantazen-catalogo/

## Qué se hizo
- Se tomó el diseño real desde `/tmp/opencode/plantazen-zip/contents/Planta_Zen_Catalogo/catalogo/` (index.html + catalog.js + photos).
- Se portó a Astro estático manteniendo estética/estructura (hero, buscador/orden, grid, modal galería, "También disponibles", footer).
- Se usaron los 18 productos reales de `catalog.js` (precios en centavos ARS, formato es-AR).
- Se copiaron las 39 fotos (78 archivos jpg+webp) a `public/photos/`.
- Se integró carrito client-side (agregar, cantidad, quitar, total, localStorage `plantazen_cart`).
- CTA principal: **Enviar pedido por WhatsApp** (`wa.me/5491123500656`) con mensaje URL-encoded:
  - `Hola Planta Zen! Quiero pedir:`
  - `- {nombre} ({maceta}) x{qty} ($precio)`
  - `Total: $total`
  - `Nombre:` / `Entrega/retiro:`
- "Copiar consulta" queda como acción secundaria en el modal.
- Contacto/redes: **solo Instagram + WhatsApp** (sin Facebook).
- `astro.config.mjs` configurado para GitHub Pages del repo real (`site` + `base=/plantazen-catalogo/`).
- Workflow `.github/workflows/deploy.yml` listo.

## Datos reales
- WhatsApp: 11 2350 0656 (`5491123500656`) https://wa.me/5491123500656
- Instagram: @plantazen.shop https://www.instagram.com/plantazen.shop/

## Build
- `npm install` OK
- `npm run build` OK (Astro static, `dist/` generado)

## Git / Deploy
- Git inicializado, commit creado en `main`:
  - `36d6b5f Planta Zen: catalogo real + carrito WhatsApp + deploy GitHub Pages`
- Remote configurado: `origin https://github.com/lucerovazquez03/plantazen-catalogo.git`
- **Push bloqueado en este entorno**: `gh auth status` = no autenticado; `git push` falla con "Invalid username or token / Password authentication is not supported".
- Pages no pudo activarse por falta de auth.

### Comandos para completar (ejecutar con sesión autenticada)
```bash
cd /home/linsaftw/proyectos/plantazen-web
# opción A: autenticar gh y pushear
gh auth login
git push -u origin main

# activar Pages (Source = GitHub Actions)
gh api -X POST repos/lucerovazquez03/plantazen-catalogo/pages -f build_type=workflow || \
gh api -X PUT repos/lucerovazquez03/plantazen-catalogo/pages -f build_type=workflow
```

Alternativa: pushear con credenciales Git válidas (PAT/SSH) al remote ya configurado.

## Siguiente paso
- Completar push + activar Pages.
- Verificar sitio en https://lucerovazquez03.github.io/plantazen-catalogo/
- Confirmar stock/precios/fotos finales con la dueña.
