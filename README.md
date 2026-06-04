# Flyinn Ecuador — Sitio Web Oficial

## Estructura del proyecto

```
web-flyinn-ecuador/
├── index.html              ← Página principal
├── assets/
│   ├── images/
│   │   ├── logo.png        ← Logo principal (nav, hero, footer) — 700×466 px
│   │   └── logo-alt.png    ← Logo alternativo cuadrado (sección IG) — 400×400 px
│   ├── css/
│   │   └── styles.css      ← Todos los estilos
│   └── js/
│       └── main.js         ← JavaScript (partículas, formulario, animaciones)
├── .github/
│   └── workflows/
│       └── deploy.yml      ← Despliega automáticamente en GitHub Pages al hacer push a main
└── .nojekyll               ← Evita que GitHub procese el sitio con Jekyll
```

## Cómo agregar o reemplazar las imágenes

Solo reemplaza los archivos en `assets/images/`:

| Archivo | Uso | Tamaño recomendado |
|---------|-----|-------------------|
| `logo.png` | Logo en navbar, hero y footer | 700×466 px mínimo, fondo transparente |
| `logo-alt.png` | Logo cuadrado en sección Instagram | 400×400 px mínimo, fondo transparente |

**Importante:** Usa PNG con fondo transparente para mejor calidad visual.  
Para máxima nitidez, exporta a 2× resolución (1400×932 y 800×800).

## Activar GitHub Pages

1. Ve a **Settings → Pages** en el repositorio
2. En **Source**, selecciona **GitHub Actions**
3. Haz un push a `main` — el workflow se ejecuta automáticamente
4. En 1-2 minutos tendrás tu enlace en: `https://stalinia.github.io/web-flyinn-ecuador/`

## Configurar WhatsApp y correo

En `index.html` busca y reemplaza:
- `593999999999` → tu número de WhatsApp real (con código de país, sin +)
- `info@flyinnecuador.com` → tu correo real

En `assets/js/main.js` para activar Klaviyo:
- Descomenta la línea `fetch('https://a.klaviyo.com/...')`
- Reemplaza `TU_API_KEY` con tu clave pública de Klaviyo

