# Solución al error 404

## Qué está pasando (el diagnóstico)
Tu repositorio de GitHub `dismac-imagenes` está bien: tiene `api/proxy.js` y todo lo demás.

El problema es que la web que pruebas, **`dismac-sku.vercel.app`**, NO es la que se construye desde ese repositorio. Es un despliegue antiguo (el que hiciste arrastrando el archivo), que nunca tuvo la función `api/proxy`. Por eso siempre da 404, hagas lo que hagas en el repo.

**La regla:** en Vercel, solo el proyecto que está *conectado a tu repositorio de GitHub* tendrá la función. Hay que crear/usar ESE proyecto y probar SU dirección.

---

## Paso 1 — Importar el repositorio en Vercel (crear el proyecto correcto)
1. Entra a **https://vercel.com** con tu cuenta (la que inició con GitHub).
2. En el panel, pulsa **Add New… → Project**.
3. En la lista de repositorios busca **`dismac-imagenes`** y pulsa **Import**.
   - Si no aparece: pulsa **Adjust GitHub App Permissions** / **Configure GitHub** y dale acceso a Vercel a ese repositorio; luego vuelve.
4. En la configuración:
   - **Framework Preset:** `Other`
   - **Root Directory:** déjalo por defecto (donde están `index.html` y la carpeta `api`)
   - **Build Command / Output:** NO toques nada, déjalo vacío/automático.
5. Pulsa **Deploy** y espera a que diga "Congratulations".

Al terminar, Vercel te da una dirección NUEVA, probablemente algo como
`https://dismac-imagenes.vercel.app` (puede variar). **Esa** es la buena.

---

## Paso 2 — Probar la función en la URL NUEVA
En el navegador abre tu dirección nueva + `/api/proxy`, por ejemplo:
```
https://dismac-imagenes.vercel.app/api/proxy
```
- ✅ Si dice `{"ok":true,"service":"dismac-proxy",...}` → ¡listo! La función ya existe. Usa esa URL para todo.
- ❌ Si dice 404 → pasa al Paso 3.

> Importante: NO pruebes en `dismac-sku.vercel.app`. Esa es la vieja. Usa la dirección del proyecto que importaste desde GitHub.

---

## Paso 3 — Si la URL nueva TAMBIÉN da 404
Quita el archivo `vercel.json` del repositorio (a veces interfiere). Ya no lo necesitas: Vercel detecta la carpeta `api` automáticamente.

1. En GitHub, entra a tu repo `dismac-imagenes`.
2. Abre el archivo **`vercel.json`** (clic en su nombre).
3. Arriba a la derecha del archivo, pulsa el ícono de **basura (Delete this file)**.
4. Abajo pulsa **Commit changes**.
5. Vercel se vuelve a desplegar solo en ~1 minuto. Repite el Paso 2.

(Si prefieres, descarga el `.zip` nuevo que te pasé —ya viene sin `vercel.json`— borra todo en el repo y vuelve a subir su contenido.)

---

## Paso 4 — Limpieza (opcional pero recomendado)
Borra el proyecto viejo para no confundirte:
1. En Vercel, entra al proyecto viejo (`dismac-sku`).
2. **Settings → Advanced → Delete Project**.

Así solo te queda el proyecto bueno, conectado a GitHub.

---

## Cuando funcione
1. Abre tu URL nueva (la principal, sin `/api/proxy`).
2. Ajustes → **Probar conexión** → debe salir `✓ Servidor propio: OK`.
3. Busca por SKU, por nombre o por ambos, y descarga.
4. Comparte esa URL con los diseñadores.

---

## Resumen en una línea
El repo está bien; el error viene de estar probando un despliegue viejo. Importa `dismac-imagenes` desde GitHub en Vercel y prueba `/api/proxy` en la dirección NUEVA.
