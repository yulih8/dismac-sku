# Descarga de imágenes Dismac (por SKU o nombre)

Busca productos en Dismac por SKU, por nombre o por ambos, y descarga sus imágenes en lote (una carpeta por producto). Usa un backend propio en Vercel (sin proxies públicos).

## Por qué salía "HTTP 404"
Vercel publicaba la web pero NO la función `api/proxy.js`. Esta versión trae `vercel.json` con **builds explícitos**, que obliga a Vercel a compilar la función. Aun así, debes desplegar de forma que incluya la carpeta `api/`.

## Despliegue correcto (paso a paso)

La forma fiable es por GitHub (NO arrastrar solo el index.html, eso crea un sitio estático sin función):

1. Crea un repositorio en github.com y sube estos 5 archivos manteniendo la estructura:
   ```
   index.html
   vercel.json
   package.json
   api/proxy.js      <-- la carpeta "api" DEBE estar
   README.md
   ```
   (Puedes usar el botón "Add file → Upload files" de GitHub y soltar la carpeta descomprimida.)
2. En Vercel: **Add New → Project → Import** ese repositorio.
   - Framework Preset: **Other**
   - Root Directory: la que contiene `index.html` y `api/`
   - **Deploy**
3. VERIFICA la función: abre en el navegador
   `https://TU-SITIO.vercel.app/api/proxy`
   - Debe mostrar: `{"ok":true,"service":"dismac-proxy",...}`
   - Si muestra 404: la carpeta `api/` no llegó al repo, o el Root Directory está mal. Corrige y vuelve a desplegar (Vercel redepliega solo al hacer push).

Cuando `/api/proxy` responda `{ok:true}`, entra a la web y pulsa **Probar conexión**: debe salir `✓ Servidor propio`.

## Uso
1. Elige el modo: **Por SKU**, **Por nombre** o **SKU y nombre**.
2. Pega la lista. En "SKU y nombre" cada línea es `SKU  Nombre` (separa con espacios, tab o `|` — sirve copiar/pegar desde Excel).
3. **Buscar imágenes**. Cada tarjeta indica: "Coincide nombre y SKU", "Coincide solo SKU" o "Coincide solo nombre".
4. Descarga con **Descargar todo / seleccionadas (ZIP)** o exporta el **reporte CSV**.

## Notas
- El proxy solo acepta dominios de Dismac / VTEX.
- "Sin resultado" = el código/nombre no está en el catálogo. "Error de conexión" = problema del proxy/despliegue.
