# Actividad A05 · Microvideo con pausas de comprensión: voleibol

Sitio web con un microvideo animado (Canvas) que se pausa tres veces para formular preguntas sobre
toque de dedos, toque de antebrazos y saque.

## Probar en local
```bash
npm install
npm start        # http://localhost:3000
```

## Publicar en Railway
1. Sube esta carpeta a un repositorio de GitHub (`git init`, `git add .`, `git commit`, `git push`).
2. En railway.com: **New Project → Deploy from GitHub repo** y elige el repositorio.
3. En el servicio: **Settings → Networking → Generate Domain**. Ese es el enlace público.

Railway define la variable `PORT` automáticamente y el servidor ya la usa. `/health` sirve de healthcheck.

## Estructura
- `server.js`: servidor Express que sirve `public/`.
- `public/index.html`, `styles.css`, `app.js`: el sitio y el microvideo.
