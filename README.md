# 🫓 Arepa e' Centro
### Un juego de vida cabimera — Cabimas, Venezuela

Juego web estilo GTA San Andreas corriendo en el navegador.

---

## Cómo publicar en Vercel

### Opción 1: GitHub + Vercel (recomendado)

1. Crea una cuenta en [github.com](https://github.com)
2. Crea un repositorio nuevo llamado `arepa-e-centro`
3. Sube estos archivos al repositorio
4. Ve a [vercel.com](https://vercel.com) y conéctalo con GitHub
5. Selecciona el repositorio → Deploy
6. Tu juego estará en: `arepa-e-centro.vercel.app`

### Opción 2: Vercel CLI (más rápido)

```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## Controles

| Tecla | Acción |
|-------|--------|
| WASD | Mover personaje |
| Mouse | Rotar cámara |
| E | Interactuar |
| ESC | Pausar / soltar mouse |
| Click | Capturar mouse |

---

## Mapa de Cabimas

- 🫓 **Kiosko Arepa e' Centro** — Tu base principal
- 🚗 **Silverado Morada** — Transporte del Guajiro  
- 🎵 **Plaza Alí Primera** — El corazón emotivo del juego
- 🏬 **Cabimas Center** — Misión del apagón
- 🏛️ **Centro Cívico** — La burocracia venezolana
- 🗑️ **Los Pozones** — La realidad de la ciudad
- 🚕 **Carrito por Puesto** — Transporte local

---

## Estructura del proyecto

```
arepa-centro/
├── index.html    ← HTML + HUD completo
├── game.js       ← Motor del juego (Three.js)
├── vercel.json   ← Configuración de deploy
└── README.md     ← Este archivo
```

---

## Stack técnico

- **Three.js r128** — Motor 3D
- **Vercel** — Hosting gratuito
- **Vanilla JS** — Sin frameworks, puro rendimiento

---

*"Este juego existe porque Cabimas merece ser jugada, no solo recordada."*
