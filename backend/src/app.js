// =====================================================================
//  MiniClub - API (backend)
//  Toutes les routes de l'application sont dans ce fichier.
// =====================================================================
const path = require('path');
const express = require('express');

const app = express();
app.use(express.json());   // pour lire le JSON envoyé par le frontend

// Sert aussi la page du frontend (pratique pour tester sans Docker :
// npm start puis http://localhost:3000)
app.use(express.static(path.join(__dirname, '..', '..', 'frontend', 'public')));

// ---- Données en mémoire (remises à zéro à chaque redémarrage) ----
const members = [
  { id: 1, nom: 'Yosra', role: 'Présidente' },
  { id: 2, nom: 'Kais', role: 'Trésorier' },
  { id: 3, nom: 'Ala', role: 'Secrétaire' },
];
let nextId = 4;

// ---- Routes techniques (utilisées par le smoke test) ----
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/version', (req, res) => {
  res.json({ version: process.env.APP_VERSION || 'dev' });
});

// ---- Routes métier : les membres du club ----

// Liste des membres
app.get('/api/members', (req, res) => {
  res.json(members);
});

// Ajouter un membre : { "nom": "Sami", "role": "Membre" }
app.post('/api/members', (req, res) => {
  const nom = String(req.body.nom || '').trim();
  const role = String(req.body.role || 'Membre').trim();

  if (nom === '') {
    return res.status(400).json({ error: 'Le nom est obligatoire' });
  }

  const member = { id: nextId++, nom: nom, role: role };
  members.push(member);
  res.status(201).json(member);
});

// Supprimer un membre
app.delete('/api/members/:id', (req, res) => {
  const index = members.findIndex((m) => m.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Membre introuvable' });
  }
  members.splice(index, 1);
  res.status(204).end();
});

module.exports = app;
