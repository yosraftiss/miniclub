// =====================================================================
//  Tests unitaires de l'API (outil intégré à Node : node --test)
//  Lancer : npm test
// =====================================================================
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

let server;
let url;

// Avant les tests : on démarre l'API sur un port libre
before(() => new Promise((resolve) => {
  server = app.listen(0, () => {
    url = `http://127.0.0.1:${server.address().port}`;
    resolve();
  });
}));

// Après les tests : on arrête l'API
after(() => {
  server.closeAllConnections();
  server.close();
});

test('GET /api/health renvoie status ok', async () => {
  const res = await fetch(`${url}/api/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
});

test('GET /api/version renvoie une version', async () => {
  const res = await fetch(`${url}/api/version`);
  const body = await res.json();
  assert.strictEqual(res.status, 200);
  assert.ok(body.version);
});

test('GET /api/members renvoie les 3 membres de départ', async () => {
  const res = await fetch(`${url}/api/members`);
  const members = await res.json();
  assert.strictEqual(res.status, 200);
  assert.strictEqual(members.length, 3);
});

test('POST /api/members ajoute un membre', async () => {
  const res = await fetch(`${url}/api/members`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nom: 'Sami', role: 'Membre' }),
  });
  const member = await res.json();
  assert.strictEqual(res.status, 201);
  assert.strictEqual(member.nom, 'Sami');
});

test('POST /api/members sans nom est refusé (400)', async () => {
  const res = await fetch(`${url}/api/members`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nom: '   ' }),
  });
  assert.strictEqual(res.status, 400);
});

test('DELETE /api/members/:id supprime un membre', async () => {
  const res = await fetch(`${url}/api/members/1`, { method: 'DELETE' });
  assert.strictEqual(res.status, 204);
  const again = await fetch(`${url}/api/members/1`, { method: 'DELETE' });
  assert.strictEqual(again.status, 404);
});
