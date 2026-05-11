# AffiliateAI — Tu tienda de afiliados con IA

## ¿Qué es esto?
Una tienda web completa para vender productos de afiliado (Amazon, Udemy, Gumroad) con IA integrada que genera descripciones automáticas, recomienda productos y atiende a los clientes por chat.

---

## PASOS PARA TENERLO ONLINE (30 minutos)

### Paso 1 — Sube el código a GitHub
1. Ve a https://github.com y haz clic en "New repository"
2. Llámalo `affiliateai-store`, márcalo como **Public**, clic en "Create repository"
3. En la página del repositorio vacío, haz clic en "uploading an existing file"
4. Arrastra TODOS los archivos de esta carpeta y haz clic en "Commit changes"

### Paso 2 — Despliega en Vercel
1. Ve a https://vercel.com y haz clic en "Add New Project"
2. Conecta tu cuenta de GitHub si no lo has hecho
3. Selecciona el repositorio `affiliateai-store`
4. Haz clic en "Deploy" — Vercel lo construye automáticamente

### Paso 3 — Añade tu API key de Claude (IMPORTANTE)
Sin esto la IA no funciona:
1. Ve a https://console.anthropic.com y crea una cuenta
2. En "API Keys", crea una nueva key y cópiala
3. En Vercel, ve a tu proyecto → Settings → Environment Variables
4. Añade: Nombre = `ANTHROPIC_API_KEY`, Valor = tu key
5. Haz clic en "Save" y luego "Redeploy"

### Paso 4 — Pon tus enlaces de afiliado reales
Abre el archivo `data/products.js` y reemplaza `TU_ID_AFILIADO` en cada URL con tu ID real:
- Amazon: https://affiliate-program.amazon.es (tu ID tiene esta pinta: tunombre-21)
- Udemy: Regístrate en https://rakuten.com buscando "Udemy"
- Gumroad: Contacta a cada creador del producto

### Paso 5 — Dominio propio (opcional, ~10€/año)
1. Compra un dominio en https://www.ionos.es o https://namecheap.com
2. En Vercel → tu proyecto → Settings → Domains → Add domain
3. Sigue las instrucciones para apuntar el dominio a Vercel

---

## ¿Cómo añadir más productos?
Abre `data/products.js` y copia el formato de cualquier producto existente.

## ¿Cómo cambiar el nombre de la tienda?
Busca "AffiliateAI" en `pages/index.js` y cámbialo por el tuyo.

## ¿Problemas?
La IA responderá a tus preguntas si le describes el error exacto.
