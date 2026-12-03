# MiniClub — Gestion des membres d'un club

Petite application web : **backend** Node.js/Express (API REST) + **frontend** HTML/CSS/JavaScript.

## Structure
```
backend/
  src/app.js        toutes les routes de l'API
  src/server.js     démarrage du serveur (port 3000)
  test/app.test.js  6 tests unitaires (node --test)
  package.json
frontend/
  public/index.html la page
  public/app.js     appels à l'API (fetch)
  public/style.css  le style
  test/check.js     vérifie que index.html contient les éléments obligatoires
```

## API
| Méthode | Route | Rôle |
|---|---|---|
| GET | /api/health | état de l'application (`{"status":"ok"}`) |
| GET | /api/version | version (variable d'environnement `APP_VERSION`) |
| GET | /api/members | liste des membres |
| POST | /api/members | ajouter un membre `{"nom":"Sami","role":"Membre"}` |
| DELETE | /api/members/:id | supprimer un membre |

## Lancer en local (Node.js 20 ou plus)
```bash
cd backend
npm install
npm start
```
Puis ouvrir http://localhost:3000

## Tests
```bash
cd backend && npm test
cd frontend && node --check public/app.js && node test/check.js
```
