# Guía paso a paso — publicar la herramienta en Vercel

Objetivo: que `https://tu-sitio.vercel.app/api/proxy` responda `{"ok":true}`. Ese es el único punto que falta; cuando eso funcione, la búsqueda y la descarga ya andan.

Tiempo: ~10 minutos. No necesitas instalar nada en tu computadora.

---

## Antes de empezar
1. Descarga el archivo `dismac-vercel.zip` que te pasé.
2. Descomprímelo (clic derecho → Extraer). Debe quedar una carpeta `dismac-vercel` con esto adentro:
   ```
   dismac-vercel/
   ├── index.html
   ├── vercel.json
   ├── package.json
   ├── api/
   │   └── proxy.js        ← ESTA carpeta "api" es la clave
   ├── README.md
   └── GUIA-PASO-A-PASO.md
   ```
   Si no ves la carpeta `api`, vuelve a descomprimir. Sin ella, saldrá el error 404.

---

## Parte 1 — Subir los archivos a GitHub

> Por qué GitHub: si arrastras archivos sueltos a Vercel, crea un sitio "estático" y NO activa la función `api/proxy`. Importar desde GitHub sí la activa. Es gratis.

1. Entra a **https://github.com** y crea una cuenta (o inicia sesión).
2. Arriba a la derecha pulsa el **+** → **New repository**.
3. En "Repository name" escribe: `dismac-imagenes`
4. Déjalo en **Public**, y pulsa **Create repository**.
5. En la página que aparece, pulsa el enlace **"uploading an existing file"** (o ve a **Add file → Upload files**).
6. Abre la carpeta `dismac-vercel` en tu computadora, **selecciona TODO lo de adentro** (incluida la carpeta `api`) y **arrástralo** a la zona de subida de GitHub.
   - Verifica que en la lista de archivos a subir aparezca **`api/proxy.js`**. Si no aparece, arrastra la carpeta `api` por separado.
7. Abajo pulsa **Commit changes**.

Debe quedar el repositorio mostrando `index.html`, `vercel.json`, `package.json`, `README.md` y una carpeta `api`.

---

## Parte 2 — Conectar Vercel con GitHub

1. Entra a **https://vercel.com** y pulsa **Sign Up** (o **Log In**).
2. Elige **Continue with GitHub** e inicia sesión. Autoriza a Vercel cuando lo pida.
3. En el panel de Vercel pulsa **Add New… → Project**.
4. Busca tu repositorio `dismac-imagenes` en la lista y pulsa **Import**.
5. En la pantalla de configuración:
   - **Framework Preset:** elige **Other**.
   - **Root Directory:** déjalo como está (debe ser la carpeta que contiene `index.html` y `api`).
   - No toques nada más.
6. Pulsa **Deploy** y espera a que termine (aparece una animación y luego "Congratulations").

---

## Parte 3 — VERIFICAR que la función existe (paso más importante)

1. Copia la URL que te dio Vercel, por ejemplo `https://dismac-imagenes.vercel.app`.
2. En el navegador, ábrela agregándole `/api/proxy` al final:
   ```
   https://dismac-imagenes.vercel.app/api/proxy
   ```
3. Mira lo que aparece:
   - ✅ Si dice **`{"ok":true,"service":"dismac-proxy",...}`** → ¡la función está lista! Pasa a la Parte 4.
   - ❌ Si dice **404** → la carpeta `api` no se subió al repositorio. Vuelve a la Parte 1, paso 6, y asegúrate de que `api/proxy.js` esté en GitHub. Al subirlo, Vercel se actualiza solo en ~1 minuto.

---

## Parte 4 — Usar la herramienta

1. Abre tu URL principal (`https://dismac-imagenes.vercel.app`).
2. Abre **Ajustes de conexión** y pulsa **Probar conexión**. Debe salir `✓ Servidor propio: OK`.
3. Elige el modo de búsqueda arriba:
   - **Por SKU** → pega una lista de códigos.
   - **Por nombre** → pega nombres de producto.
   - **SKU y nombre** → una línea por producto: `SKU␣Nombre` (sirve pegar desde Excel).
4. Pulsa **Buscar imágenes**. Cada resultado te dirá si coincide *nombre y SKU*, *solo SKU* o *solo nombre*.
5. Selecciona las imágenes que quieras y pulsa **Descargar todo (ZIP)** o **Descargar seleccionadas (ZIP)**. Se bajan en carpetas por producto.

---

## Compartir con los otros diseñadores
Solo pásales la URL `https://dismac-imagenes.vercel.app`. No necesitan instalar ni configurar nada; la usan desde el navegador.

---

## Si algo falla
- **`/api/proxy` da 404:** la carpeta `api` no llegó a GitHub. Es lo más común. Súbela y listo.
- **`Probar conexión` da ✓ pero un SKU sale "Sin resultado":** ese código no está en el catálogo de Dismac. Prueba ese producto en modo "Por nombre".
- **Sale "respondió pero no es JSON":** Dismac usa otra ruta de API. Avísame con un SKU de ejemplo y lo ajusto.
- Cualquier cambio que hagas en los archivos de GitHub, Vercel lo republica solo en ~1 minuto.
