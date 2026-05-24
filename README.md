# ⬡ MensForge — Premium Masculine Productivity Platform

Plataforma de productividad masculina con SEO optimizado y zonas Adsense estratégicas.

## 🚀 Stack
- **Next.js 14** (App Router + Static Generation)
- **TypeScript**
- **Tailwind CSS**
- **Google Adsense** ready

## 📦 Instalación local

```bash
npm install
npm run dev
# → http://localhost:3000
```

## 🌐 Deploy en Vercel (GRATIS)

### Paso 1 — Sube a GitHub
```bash
git init
git add .
git commit -m "🚀 MensForge initial commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/mensforge.git
git push -u origin main
```

### Paso 2 — Conecta Vercel
1. Ve a https://vercel.com
2. "New Project" → Importa tu repo de GitHub
3. Framework: **Next.js** (auto-detectado)
4. Click "Deploy"
5. ✅ En 2 minutos tienes: `mensforge.vercel.app`

### Paso 3 — Dominio propio (recomendado para Adsense)
1. Compra `mensforge.com` en https://porkbun.com (~8€/año)
2. Vercel → Settings → Domains → Add Domain
3. Configura los DNS según indique Vercel
4. SSL automático ✅

## 💰 Configurar Google Adsense

### 1. Solicitar cuenta
- Ve a https://adsense.google.com
- Solicita acceso con tu dominio propio
- Espera aprobación (2-4 semanas)

### 2. Activar anuncios en el código
En `src/app/layout.tsx`, descomenta la línea del script:
```tsx
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXX" crossOrigin="anonymous" />
```
Reemplaza `ca-pub-XXXXXXXX` con tu Publisher ID real.

### 3. Configurar slots en AdBanner
En `src/components/ArticleContent.tsx`, reemplaza los slot IDs:
```ts
const AD_SLOTS = {
  leaderboard: 'TU_SLOT_ID_1',
  rectangle:   'TU_SLOT_ID_2',
  footer:      'TU_SLOT_ID_3',
}
```

### 4. Cambiar a producción
En `src/components/AdBanner.tsx`, cambia `PUBLISHER_ID`:
```ts
const PUBLISHER_ID = 'ca-pub-TU_ID_REAL'
```

## 📊 Zonas Adsense por artículo
Cada artículo tiene 3 zonas estratégicas:
- **Zona 1** — Leaderboard 728×90 (debajo del primer H2)
- **Zona 2** — Rectangle 336×280 (mitad del contenido — mayor CTR)
- **Zona 3** — Leaderboard 728×90 (antes de artículos relacionados)

## 🔍 SEO
- Metadata dinámica por artículo
- Sitemap automático en `/sitemap.xml`
- FAQ Schema JSON-LD en cada artículo
- Article Schema JSON-LD
- Open Graph tags
- Canonical URLs
- Static Generation (máxima velocidad)

## 📝 Añadir nuevos artículos
Edita `src/lib/articles.ts` y añade un nuevo objeto al array `articles`.
La URL se genera automáticamente como `/blog/TU_SLUG`.

## 📁 Estructura del proyecto
```
src/
├── app/
│   ├── page.tsx              # Homepage
│   ├── blog/
│   │   ├── page.tsx          # Lista de artículos
│   │   └── [slug]/page.tsx   # Artículo dinámico
│   ├── dashboard/page.tsx
│   ├── layout.tsx            # Root layout + Adsense
│   ├── sitemap.ts            # Sitemap automático
│   └── robots.ts
├── components/
│   ├── Navbar.tsx
│   ├── AdBanner.tsx          # Componente Adsense
│   └── ArticleContent.tsx    # Renderizador de artículos
├── lib/
│   └── articles.ts           # Los 15 artículos SEO
└── styles/
    └── globals.css
```

## 💡 Próximos pasos para escalar ingresos
1. Añade Google Analytics 4 en `layout.tsx`
2. Configura Google Search Console con tu sitemap
3. Publica 5 artículos más por mes
4. Activa Auto Ads en el panel Adsense
5. Añade afiliados Amazon en los artículos de suplementos

---
© 2025 MensForge
